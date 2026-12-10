import fs from 'fs'
import path from 'path'
import PatrocinadoresClient, { type NivelPatrocinio } from './PatrocinadoresClient'
import { getSponsorInfo } from './sponsors-data'


const ordenadorNatural = new Intl.Collator('es', { numeric: true, sensitivity: 'base' })
const esCarpeta = (ruta: string) => fs.statSync(ruta).isDirectory()

/**
 * Lee dinámicamente las carpetas de `public/patrocinadores/` para construir
 * los niveles de patrocinio y extraer el logotipo y datos de cada empresa.
 */
function leerPatrocinadores(): NivelPatrocinio[] {
  const carpetaBase = path.join(process.cwd(), 'public', 'patrocinadores')

  if (!fs.existsSync(carpetaBase)) return []

  const carpetasNiveles = fs
    .readdirSync(carpetaBase)
    .filter((nombre) => esCarpeta(path.join(carpetaBase, nombre)))
    .sort(ordenadorNatural.compare)

  return carpetasNiveles
    .map((carpetaNivel) => {
      const rutaNivel = path.join(carpetaBase, carpetaNivel)
      const nombreNivel = carpetaNivel.replace(/^\d+\s+/, '')

      const carpetasEmpresas = fs
        .readdirSync(rutaNivel)
        .filter((nombre) => esCarpeta(path.join(rutaNivel, nombre)))
        .sort(ordenadorNatural.compare)

      const patrocinadores = carpetasEmpresas
        .map((carpetaEmpresa) => {
          const rutaEmpresa = path.join(rutaNivel, carpetaEmpresa)
          const archivos = fs.readdirSync(rutaEmpresa)
          const archivoLogo = archivos.find((archivo) =>
            /\.(png|jpg|jpeg|svg|webp)$/i.test(archivo)
          )

          if (!archivoLogo) return null

          const rutaLogo =
            '/patrocinadores/' +
            [carpetaNivel, carpetaEmpresa, archivoLogo]
              .map((segmento) => encodeURIComponent(segmento))
              .join('/')

          const datosExtra = getSponsorInfo(carpetaEmpresa)

          return {
            nombre: datosExtra.name,
            logo: rutaLogo,
            url: datosExtra.url,
            alturaLogo: datosExtra.logoHeight,
          }
        })
        .filter((item): item is NonNullable<typeof item> => item !== null)

      return { nombre: nombreNivel, patrocinadores }
    })
    .filter((nivel) => nivel.patrocinadores.length > 0)
}

export default function PatrocinadoresPage() {
  const niveles = leerPatrocinadores()
  return <PatrocinadoresClient niveles={niveles} />
}