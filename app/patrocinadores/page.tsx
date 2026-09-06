import fs from 'fs'
import path from 'path'
import PatrocinadoresClient, { type Tier } from './PatrocinadoresClient'

function readSponsors(): Tier[] {
  const baseDir = path.join(process.cwd(), 'public', 'patrocinadores')

  if (!fs.existsSync(baseDir)) return []

  const tierFolders = fs
    .readdirSync(baseDir)
    .filter((f) => fs.statSync(path.join(baseDir, f)).isDirectory())
    .sort()

  return tierFolders
    .map((tierFolder) => {
      const tierPath = path.join(baseDir, tierFolder)
      // "01 Diamante" → "Diamante"
      const tierName = tierFolder.replace(/^\d+\s+/, '')

      const companies = fs
        .readdirSync(tierPath)
        .filter((f) => fs.statSync(path.join(tierPath, f)).isDirectory())
        .sort()

      const sponsors = companies
        .map((company) => {
          const companyPath = path.join(tierPath, company)
          const files = fs.readdirSync(companyPath)
          const logoFile = files.find((f) => /\.(png|jpg|jpeg|svg|webp)$/i.test(f))

          if (!logoFile) return null

          // Codificar cada segmento por separado para manejar espacios y tildes
          const logo =
            '/patrocinadores/' +
            [tierFolder, company, logoFile]
              .map((s) => encodeURIComponent(s))
              .join('/')

          return { name: company, logo }
        })
        .filter(Boolean) as { name: string; logo: string }[]

      return { name: tierName, sponsors }
    })
    .filter((tier) => tier.sponsors.length > 0)
}

export default function PatrocinadoresPage() {
  const tiers = readSponsors()
  return <PatrocinadoresClient tiers={tiers} />
}
