'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useTranslation } from '@/hooks/use-translation'
import { PageBackground } from '@/components/layout/page-background'
import { Footer } from '@/components/layout/footer'

export type Patrocinador = {
  nombre: string
  logo: string
  /** Web del patrocinador. Si no tiene URL, la tarjeta no es clicable. */
  url?: string
  /** Clases de altura personalizadas para ajustar el logo de este patrocinador */
  alturaLogo?: string
}

export type NivelPatrocinio = {
  nombre: string
  patrocinadores: Patrocinador[]
}

const ESTILOS_POR_NIVEL: Record<
  string,
  { texto: string;fondo: string; colorHex: string }
> = {
  Diamante: {
    texto: 'text-cyan-300',
    fondo: 'bg-[#0C4853]/10',
    colorHex: '#67e8f9',
  },
  Rubí: {
    texto: 'text-rose-400',
    fondo: 'bg-[#1a0810]/85',
    colorHex: '#fb7185',
  },
  Cuarzo: {
    texto: 'text-violet-400',
    fondo: 'bg-[#110b24]/85',
    colorHex: '#a78bfa',
  },
  Titanio: {
    texto: 'text-slate-300',
    fondo: 'bg-[#0f141f]/85',
    colorHex: '#cbd5e1',
  },
  Acero: {
    texto: 'text-zinc-400',
    fondo: 'bg-[#121318]/85',
    colorHex: '#a1a1aa',
  },
}
const ESTILO_POR_DEFECTO = {
  texto: 'text-slate-400',
  fondo: 'bg-slate-800/20',
  colorHex: '#8E9BB8',
}

const ALTURA_LOGO_POR_NIVEL: Record<string, string> = {
  Diamante: 'h-24 md:h-32',
  Rubí: 'h-16 md:h-20',
  Cuarzo: 'h-14 md:h-16',
  Titanio: 'h-12 md:h-14',
  Acero: 'h-10 md:h-12',
}

const ALTURA_TARJETA_POR_NIVEL: Record<string, string> = {
  Diamante: 'h-56',
  Rubí: 'h-48',
  Cuarzo: 'h-44',
  Titanio: 'h-40',
  Acero: 'h-36',
}

/**
 * Calcula las columnas de la cuadrícula para centrar los bloques
 * cuando un nivel tiene pocos patrocinadores (1 o 2).
 */
function obtenerColumnasCuadricula(cantidad: number): string {
  if (cantidad === 1) return 'grid-cols-1 max-w-xs mx-auto'
  if (cantidad === 2) return 'grid-cols-2 max-w-lg mx-auto'
  if (cantidad <= 3) return 'grid-cols-2 sm:grid-cols-3'
  return 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-4'
}

interface TarjetaPatrocinadorProps {
  patrocinador: Patrocinador
  colorHex: string
  claseFondo: string
  alturaLogoPorDefecto: string
  alturaTarjeta: string
}

function TarjetaPatrocinador({
  patrocinador,
  colorHex,
  claseFondo,
  alturaLogoPorDefecto,
  alturaTarjeta,
}: TarjetaPatrocinadorProps) {
  const clasesBase = `group relative flex items-center justify-center overflow-hidden rounded-xl border border-solid p-6 transition-all duration-300 ${claseFondo} ${alturaTarjeta}`
  const estiloBorde = { borderColor: `${colorHex}59` }

  const contenido = (
    <Image
      src={patrocinador.logo}
      alt={patrocinador.nombre}
      width={400}
      height={200}
      className={`w-auto ${patrocinador.alturaLogo ?? alturaLogoPorDefecto} object-contain transition-transform duration-300 ${
        patrocinador.url ? 'group-hover:scale-105' : ''
      }`}
    />
  )

  if (!patrocinador.url) {
    return (
      <div className={clasesBase} style={estiloBorde}>
        {contenido}
      </div>
    )
  }

  return (
    <a
      href={patrocinador.url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={patrocinador.nombre}
      className={`${clasesBase} hover:-translate-y-1 hover:shadow-lg`}
      style={estiloBorde}
    >
      {contenido}
    </a>
  )
}

export default function PatrocinadoresClient({ niveles }: { niveles: NivelPatrocinio[] }) {
  const { t } = useTranslation()

  return (
    <PageBackground>
    <div className="py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Cabecera */}
        <div className="mb-16 text-center">
          <h1 className="font-overpass mb-6 text-4xl font-bold text-white sm:text-5xl">
            {t('sponsors.title')}
          </h1>
          <p className="mx-auto max-w-3xl text-xl text-white/80">
            {t('sponsors.subtitle')}
          </p>
        </div>

        {/* Listado de niveles */}
        <div className="mx-auto max-w-6xl space-y-20">
          {niveles.map((nivel) => {
            const estilo = ESTILOS_POR_NIVEL[nivel.nombre] ?? ESTILO_POR_DEFECTO
            const alturaLogo = ALTURA_LOGO_POR_NIVEL[nivel.nombre] ?? 'h-14 md:h-16'
            const alturaTarjeta = ALTURA_TARJETA_POR_NIVEL[nivel.nombre] ?? 'h-40'

            return (
              <section key={nivel.nombre}>
                {/* Título del nivel con líneas laterales */}
                <div className="mb-8 flex items-center gap-4">
                  <div className="h-px flex-1" style={{ backgroundColor: `${estilo.colorHex}80` }} />
                  <h2 className="font-overpass text-xl font-bold" style={{ color: estilo.colorHex }}>
                    {nivel.nombre}
                  </h2>
                  <div className="h-px flex-1" style={{ backgroundColor: `${estilo.colorHex}80` }} />
                </div>

                <div className={`grid items-center gap-6 ${obtenerColumnasCuadricula(nivel.patrocinadores.length)}`}>
                  {nivel.patrocinadores.map((patrocinador) => (
                    <TarjetaPatrocinador
                      key={patrocinador.logo}
                      patrocinador={patrocinador}
                      colorHex={estilo.colorHex}
                      claseFondo={estilo.fondo}
                      alturaLogoPorDefecto={alturaLogo}
                      alturaTarjeta={alturaTarjeta}
                    />
                  ))}
                </div>
              </section>
            )
          })}
        </div>

        {/* (CTA) */}
        <div className="mt-32 text-center">
          <h2 className="font-overpass mb-4 text-2xl font-bold text-white md:text-3xl">
            {t('sponsors.become_sponsor_title')}
          </h2>
          <p className="mx-auto mb-8 max-w-2xl text-lg text-white/90">
            {t('sponsors.become_sponsor_description')}
          </p>
          <Link
            href="/contacto"
            className=" group relative overflow-hidden inline-flex items-center justify-center rounded-xl bg-white px-8 py-3 text-sm font-bold text-[#00338D] transition-colors duration-1000 hover:bg-[var(--surface-card-navy)] hover:border hover:border-white hover:text-white"
          >
            <span className="relative z-10">
              {t("sponsors.contact_button")}
            </span>
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/35 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full"
            />
          </Link>
        </div>
      </div>
    </div>
    <Footer embedded />
    </PageBackground>
  )
}