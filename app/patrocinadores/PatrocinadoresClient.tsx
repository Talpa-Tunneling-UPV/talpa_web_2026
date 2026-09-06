'use client'

import { useTranslation } from '@/hooks/use-translation'
import Image from 'next/image'

export type Sponsor = {
  name: string
  logo: string
}

export type Tier = {
  name: string
  sponsors: Sponsor[]
}

const TIER_STYLES: Record<string, { text: string; border: string; bg: string }> = {
  'Diamante': {
    text: 'text-cyan-300',
    border: 'border-cyan-400/30',
    bg: 'bg-cyan-950/20',
  },
  'Rubí': {
    text: 'text-rose-400',
    border: 'border-rose-400/30',
    bg: 'bg-rose-950/20',
  },
  'Cuarzo': {
    text: 'text-violet-400',
    border: 'border-violet-400/30',
    bg: 'bg-violet-950/20',
  },
  'Titanio': {
    text: 'text-slate-300',
    border: 'border-slate-400/30',
    bg: 'bg-slate-800/20',
  },
  'Acero': {
    text: 'text-zinc-400',
    border: 'border-zinc-500/30',
    bg: 'bg-zinc-800/20',
  },
}

const TIER_LOGO_HEIGHT: Record<string, string> = {
  'Diamante': 'h-24 md:h-32',
  'Rubí': 'h-16 md:h-20',
  'Cuarzo': 'h-14 md:h-16',
  'Titanio': 'h-12 md:h-14',
  'Acero': 'h-10 md:h-12',
}

const TIER_CARD_HEIGHT: Record<string, string> = {
  'Diamante': 'h-56',
  'Rubí': 'h-48',
  'Cuarzo': 'h-44',
  'Titanio': 'h-40',
  'Acero': 'h-36',
}

const SPONSOR_LOGO_HEIGHT_ALL: Record<string, string> = {
  'SEW Eurodrive': 'h-20 md:h-24',
  'Rover': 'h-20 md:h-24',
  'Valenciaport': 'h-32 md:h-36',
  'Becsa': 'h-20 md:h-24',
  'FluidPort': 'h-28 md:h-32',
  'Gedore': 'h-24 md:h-28',
  'Savino del Bene': 'h-32 md:h-36',
  'Solutioma': 'h-24 md:h-28',
  'Ebara': 'h-20 md:h-24',
  'Aula Torrecid': 'h-32 md:h-36',
  'Thyssenkrup': 'h-20 md:h-24',
  'Catedra HP': 'h-28 md:h-32',
  'BP' : 'h-20 md:h-24',
  'Istobal': 'h-20 md:h-24',
  'Metalesa' : 'h-16 md:h-20',
  '4.GVA' : 'h-32 md:h-36',
  'Santander' : 'h-28 md:h-32',
}

const DEFAULT_STYLE = { text: 'text-gray-300', border: 'border-gray-500/30', bg: 'bg-gray-800/20' }

function getGridCols(count: number): string {
  if (count === 1) return 'grid-cols-1 max-w-xs mx-auto'
  if (count === 2) return 'grid-cols-2 max-w-lg mx-auto'
  if (count <= 3) return 'grid-cols-2 sm:grid-cols-3'
  return 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-4'
}

export default function PatrocinadoresClient({ tiers }: { tiers: Tier[] }) {
  const { t } = useTranslation()

  return (
    <div className="min-h-screen py-20 bg-gradient-to-b from-black to-gray-900">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">

        {/* Título */}
        <div className="text-center mb-16">
          <h1 className="font-overpass text-4xl sm:text-5xl font-bold mb-6">
            <span className="gradient-text">{t('sponsors.title')}</span>
          </h1>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            {t('sponsors.subtitle')}
          </p>
        </div>

        {/* Tiers */}
        <div className="space-y-20 max-w-6xl mx-auto">
          {tiers.map((tier) => {
            const style = TIER_STYLES[tier.name] ?? DEFAULT_STYLE
            const logoHeight = TIER_LOGO_HEIGHT[tier.name] ?? 'h-14 md:h-16'
            const cardHeight = TIER_CARD_HEIGHT[tier.name] ?? 'h-40'

            return (
              <div key={tier.name}>
                {/* Cabecera del tier */}
                <div className="flex items-center gap-4 mb-8">
                  <div className={`flex-1 h-px ${style.border} border-t`} />
                  <h2 className={`font-overpass text-xl font-bold ${style.text}`}>
                    {tier.name}
                  </h2>
                  <div className={`flex-1 h-px ${style.border} border-t`} />
                </div>

                {/* Grid de logos */}
                <div className={`grid gap-6 items-center ${getGridCols(tier.sponsors.length)}`}>
                  {tier.sponsors.map((sponsor) => (
                    <div
                      key={sponsor.name}
                      className={`flex justify-center items-center p-6 rounded-xl border ${style.border} ${style.bg} transition-opacity duration-300 hover:opacity-80 ${cardHeight} overflow-hidden`}
                    >
                      <Image
                        src={sponsor.logo}
                        alt={sponsor.name}
                        width={400}
                        height={200}
                        className={`w-auto ${SPONSOR_LOGO_HEIGHT_ALL[sponsor.name] ?? logoHeight} object-contain`}
                      />
                    </div>
                  ))}
                </div>
              </div>
            )
          })}
        </div>

        {/* CTA */}
        <div className="mt-32 text-center">
          <h2 className="font-overpass text-2xl md:text-3xl font-bold mb-4">
            <span className="gradient-text">{t('sponsors.become_sponsor_title')}</span>
          </h2>
          <p className="text-lg text-gray-400 mb-8 max-w-2xl mx-auto">
            {t('sponsors.become_sponsor_description')}
          </p>
          <a href="/contacto" className="inline-block btn-primary">
            {t('sponsors.contact_button')}
          </a>
        </div>

      </div>
    </div>
  )
}
