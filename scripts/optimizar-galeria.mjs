// ======================================================
// TALPA TUNNELING - PROCESADOR MULTIMEDIA
// ======================================================
//
// Entrada: media-originales/<album>/
// Salida:  public/galeria/<album>/
//
// Formatos de imagen:
// JPG, JPEG, PNG, WebP, TIFF, HEIC, HEIF
//
// Formatos de vídeo:
// MP4, MOV, M4V, MKV, AVI, WebM
//
// Ejecutar:
// node scripts/optimizar-galeria.mjs
//
// También admite una carpeta externa:
// MEDIA_ORIGEN="../Talpa-Media-Originales" node scripts/optimizar-galeria.mjs
//
// ======================================================

import {
  mkdir,
  readdir,
  readFile,
  rename,
  rm,
  stat,
} from "node:fs/promises"

import path from "node:path"
import { execFile } from "node:child_process"
import { promisify } from "node:util"

import sharp from "sharp"
import heicConvert from "heic-convert"

const execFileAsync = promisify(execFile)

// ======================================================
// CONFIGURACIÓN
// ======================================================

const ORIGEN = process.env.MEDIA_ORIGEN ?? "media-originales"
const DESTINO = "public/galeria"

const FORMATOS_IMAGEN = /\.(jpe?g|png|webp|tiff?|heic|heif)$/i
const FORMATOS_VIDEO = /\.(mp4|mov|m4v|mkv|avi|webm)$/i

const FORMATO_MB = (bytes) =>
  (bytes / (1024 * 1024)).toFixed(2)

// ======================================================
// ESTADÍSTICAS
// ======================================================

const stats = {
  imagenes: 0,
  videos: 0,
  omitidos: 0,
  errores: 0,
  pesoOriginal: 0,
  pesoOptimizado: 0,
}

// Carpetas temporales
const temporal = `${DESTINO}.tmp-${process.pid}`
const respaldo = `${DESTINO}.backup-${process.pid}`

let respaldoCreado = false
let publicado = false

// ======================================================
// UTILIDADES
// ======================================================

// Normalizar nombres de archivos y álbumes
const limpiar = (nombre) =>
  nombre
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "") || "sin-nombre"

// Generar nombres únicos
function nombreUnico(base, utilizados) {
  let nombre = base
  let contador = 2

  while (utilizados.has(nombre)) {
    nombre = `${base}-${contador}`
    contador++
  }

  utilizados.add(nombre)

  return nombre
}

// Comprobar si existe una ruta
async function existe(ruta) {
  try {
    await stat(ruta)
    return true
  } catch (error) {
    if (error.code === "ENOENT") return false
    throw error
  }
}

// ======================================================
// COMPROBAR FFMPEG
// ======================================================

async function comprobarFFmpeg() {
  try {
    await execFileAsync("ffmpeg", ["-version"], {
      windowsHide: true,
      maxBuffer: 2 * 1024 * 1024,
    })
  } catch {
    throw new Error(
      "Hay vídeos, pero FFmpeg no está instalado o no está disponible en el PATH."
    )
  }
}

// ======================================================
// PROCESAR IMÁGENES
// ======================================================

async function procesarImagen(rutaOriginal, destino, archivo) {
  const esHEIC = /\.(heic|heif)$/i.test(archivo)

  // HEIC / HEIF -> PNG en memoria -> WebP
  if (esHEIC) {
    const bufferOriginal = await readFile(rutaOriginal)

    const pngBuffer = await heicConvert({
      buffer: bufferOriginal,
      format: "PNG",
    })

    await sharp(pngBuffer)
      .rotate()
      .resize({
        width: 1600,
        height: 1600,
        fit: "inside",
        withoutEnlargement: true,
      })
      .webp({
        quality: 80,
      })
      .toFile(destino)

    return
  }

  // JPG / PNG / WebP / TIFF -> WebP
  await sharp(rutaOriginal)
    .rotate()
    .resize({
      width: 1600,
      height: 1600,
      fit: "inside",
      withoutEnlargement: true,
    })
    .webp({
      quality: 80,
    })
    .toFile(destino)
}

// ======================================================
// PROCESAR VÍDEOS
// ======================================================

async function procesarVideo(rutaOriginal, destino) {
  await execFileAsync(
    "ffmpeg",
    [
      "-hide_banner",
      "-loglevel", "error",
      "-y",

      "-i", rutaOriginal,

      // Vídeo principal y audio opcional
      "-map", "0:v:0",
      "-map", "0:a?",

      // Resolución máxima 1920x1920
      "-vf",
      "scale=w=1920:h=1920:force_original_aspect_ratio=decrease:force_divisible_by=2",

      // Códec de vídeo
      "-c:v", "libx264",
      "-preset", "medium",
      "-crf", "23",
      "-pix_fmt", "yuv420p",

      // Códec de audio
      "-c:a", "aac",
      "-b:a", "128k",

      // Reproducción web
      "-movflags", "+faststart",

      destino,
    ],
    {
      windowsHide: true,
      maxBuffer: 10 * 1024 * 1024,
    }
  )
}

// ======================================================
// RESUMEN FINAL
// ======================================================

async function mostrarResumen() {
  const ahorro =
    stats.pesoOriginal - stats.pesoOptimizado

  const porcentaje =
    stats.pesoOriginal > 0
      ? (
          (ahorro / stats.pesoOriginal) * 100
        ).toFixed(1)
      : "0.0"

  console.log("\n========================================")
  console.log("       RESUMEN DE PROCESAMIENTO")
  console.log("========================================")

  console.log(`Imágenes procesadas:    ${stats.imagenes}`)
  console.log(`Vídeos procesados:      ${stats.videos}`)
  console.log(`Archivos omitidos:      ${stats.omitidos}`)
  console.log(`Errores:                ${stats.errores}`)

  console.log("----------------------------------------")

  console.log(
    `Peso original:          ${FORMATO_MB(stats.pesoOriginal)} MB`
  )

  console.log(
    `Peso optimizado:        ${FORMATO_MB(stats.pesoOptimizado)} MB`
  )

  console.log(
    `Ahorro:                 ${FORMATO_MB(ahorro)} MB`
  )

  console.log(
    `Reducción:              ${porcentaje}%`
  )

  console.log("========================================")
}

// ======================================================
// PROCESAMIENTO PRINCIPAL
// ======================================================

async function main() {

  // 1. Comprobar carpeta de origen

  let albumes

  try {
    albumes = await readdir(ORIGEN, {
      withFileTypes: true,
    })
  } catch (error) {
    if (error.code === "ENOENT") {
      throw new Error(
        `No existe la carpeta "${ORIGEN}".`
      )
    }

    throw error
  }

  const carpetas = albumes.filter(
    (item) => item.isDirectory()
  )

  if (carpetas.length === 0) {
    throw new Error(
      "No se encontraron álbumes en media-originales."
    )
  }

  // 2. Comprobar archivos compatibles

  let archivosCompatibles = 0
  let necesitaFFmpeg = false

  for (const album of carpetas) {

    const entradas = await readdir(
      path.join(ORIGEN, album.name),
      { withFileTypes: true }
    )

    for (const entrada of entradas) {

      if (!entrada.isFile()) continue

      if (FORMATOS_IMAGEN.test(entrada.name)) {
        archivosCompatibles++
      }

      else if (FORMATOS_VIDEO.test(entrada.name)) {
        archivosCompatibles++
        necesitaFFmpeg = true
      }
    }
  }

  if (archivosCompatibles === 0) {
    throw new Error(
      "No se encontraron imágenes ni vídeos compatibles."
    )
  }

  // 3. Comprobar FFmpeg antes de procesar

  if (necesitaFFmpeg) {
    await comprobarFFmpeg()
  }

  // 4. Crear carpeta temporal

  await mkdir(path.dirname(DESTINO), {
    recursive: true,
  })

  await rm(temporal, {
    recursive: true,
    force: true,
  })

  await mkdir(temporal, {
    recursive: true,
  })

  console.log("\nIniciando procesamiento multimedia...\n")

  // 5. Procesar álbumes

  const albumesUtilizados = new Set()

  for (const album of carpetas) {

    const nombreAlbum = nombreUnico(
      limpiar(album.name),
      albumesUtilizados
    )

    const carpetaOrigen = path.join(
      ORIGEN,
      album.name
    )

    const carpetaDestino = path.join(
      temporal,
      nombreAlbum
    )

    await mkdir(carpetaDestino, {
      recursive: true,
    })

    const entradas = await readdir(
      carpetaOrigen,
      { withFileTypes: true }
    )

    const nombresUtilizados = new Set()

    for (const entrada of entradas) {

      if (!entrada.isFile()) continue

      const archivo = entrada.name

      const esImagen = FORMATOS_IMAGEN.test(archivo)
      const esVideo = FORMATOS_VIDEO.test(archivo)

      // Omitir formatos no admitidos

      if (!esImagen && !esVideo) {
        console.warn(
          "OMITIDO (formato no admitido):",
          archivo
        )

        stats.omitidos++
        continue
      }

      const rutaOriginal = path.join(
        carpetaOrigen,
        archivo
      )

      try {

        // Tamaño original

        const pesoAntes = (
          await stat(rutaOriginal)
        ).size

        // Nombre único

        const nombreBase = limpiar(
          path.parse(archivo).name
        )

        const nombreFinal = nombreUnico(
          nombreBase,
          nombresUtilizados
        )

        const extensionSalida = esImagen
          ? ".webp"
          : ".mp4"

        const destino = path.join(
          carpetaDestino,
          `${nombreFinal}${extensionSalida}`
        )

        // Procesar imagen

        if (esImagen) {
          await procesarImagen(
            rutaOriginal,
            destino,
            archivo
          )
        }

        // Procesar vídeo

        else {
          await procesarVideo(
            rutaOriginal,
            destino
          )
        }

        // Tamaño final

        const pesoDespues = (
          await stat(destino)
        ).size

        if (esImagen) {
          stats.imagenes++
        } else {
          stats.videos++
        }

        stats.pesoOriginal += pesoAntes
        stats.pesoOptimizado += pesoDespues

        console.log(
          "OK:",
          destino,
          `(${FORMATO_MB(pesoAntes)} MB → ${FORMATO_MB(pesoDespues)} MB)`
        )

      } catch (error) {

        console.error(
          "ERROR:",
          archivo,
          "-",
          error.message
        )

        stats.errores++
      }
    }
  }

  // 6. No publicar si hay errores

  if (stats.errores > 0) {
    throw new Error(
      `${stats.errores} archivo(s) no pudieron procesarse. Se conserva la galería anterior.`
    )
  }

  if (stats.imagenes + stats.videos === 0) {
    throw new Error(
      "No se ha generado ningún archivo multimedia."
    )
  }

  // 7. Sustituir galería anterior

  const destinoExiste = await existe(DESTINO)

  if (destinoExiste) {

    if (await existe(respaldo)) {
      throw new Error(
        `Ya existe un respaldo en "${respaldo}". Revísalo antes de continuar.`
      )
    }

    await rename(DESTINO, respaldo)

    respaldoCreado = true
  }

  try {

    await rename(temporal, DESTINO)

    publicado = true

  } catch (error) {

    if (respaldoCreado) {

      await rename(respaldo, DESTINO)

      respaldoCreado = false
    }

    throw error
  }

  // 8. Eliminar respaldo después de publicar

  if (respaldoCreado) {

    try {

      await rm(respaldo, {
        recursive: true,
        force: true,
      })

      respaldoCreado = false

    } catch (error) {

      console.warn(
        `AVISO: No se pudo eliminar el respaldo "${respaldo}":`,
        error.message
      )
    }
  }
}

// ======================================================
// EJECUCIÓN Y RECUPERACIÓN
// ======================================================

try {

  await main()

} catch (error) {

  console.error(
    "\nPROCESAMIENTO INTERRUMPIDO:",
    error.message
  )

  // Eliminar temporales

  try {

    await rm(temporal, {
      recursive: true,
      force: true,
    })

  } catch (cleanupError) {

    console.error(
      "No se pudo limpiar la carpeta temporal:",
      cleanupError.message
    )
  }

  // Restaurar respaldo si es necesario

  if (
    respaldoCreado &&
    !(await existe(DESTINO))
  ) {

    try {

      await rename(respaldo, DESTINO)

      respaldoCreado = false

      console.log(
        "Se ha restaurado la galería anterior."
      )

    } catch (restoreError) {

      console.error(
        `ATENCIÓN: No se pudo restaurar el respaldo "${respaldo}":`,
        restoreError.message
      )
    }
  }

  process.exitCode = 1

} finally {

  await mostrarResumen()
}

// ======================================================
// CONFIRMACIÓN
// ======================================================

if (publicado) {

  console.log(
    "\nGalería actualizada correctamente.\n"
  )
}