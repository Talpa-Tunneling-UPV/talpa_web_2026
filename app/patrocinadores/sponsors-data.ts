export interface SponsorInfo {
  name: string
  url?: string
  logoHeight?: string
}

interface SponsorEntry extends SponsorInfo {
  match: string[]
}

const SPONSORS: SponsorEntry[] = [
  // ── Diamante ──
  { match: ["upv", "universitatpolitecnicadevalencia"], name: "Universitat Politècnica de València", url: "https://www.upv.es" },
  { match: ["generacionespontanea", "ge"], name: "Generación Espontánea", url: "https://generacionespontanea.upv.es" },
  { match: ["caminosupv", "caminos"], name: "Caminos UPV", url: "https://www.iccp.upv.es" },
  { match: ["gva", "generalitatvalenciana"], name: "Generalitat Valenciana", url: "https://www.gva.es", logoHeight: "h-32 md:h-36" },
  { match: ["pavasal"], name: "Pavasal", url: "https://www.pavasal.com" },

  // ── Rubí ──
  { match: ["becsa"], name: "Becsa", url: "https://www.becsa.es", logoHeight: "h-20 md:h-24" },
  { match: ["chm"], name: "CHM", url: "https://www.chm.es" },
  { match: ["rover"], name: "Rover", url: "https://rovergrupo.com", logoHeight: "h-20 md:h-24" },
  { match: ["santander"], name: "Santander", url: "https://www.bancosantander.es", logoHeight: "h-28 md:h-32" },
  { match: ["valenciaport"], name: "Valenciaport", url: "https://www.valenciaport.com", logoHeight: "h-32 md:h-36" },

  // ── Cuarzo ──
  { match: ["caixalavall", "caixalavall"], name: "CaixaLaVall", url: "https://www.caixalavall.com", logoHeight: "h-20 md:h-24" },
  { match: ["fluidport"], name: "FluidPort", url: "https://www.fluidport.es", logoHeight: "h-28 md:h-32" },
  { match: ["gedore"], name: "Gedore", url: "https://www.gedore.com", logoHeight: "h-24 md:h-28" },
  { match: ["seweurodrive", "sew"], name: "SEW Eurodrive", url: "https://www.sew-eurodrive.es", logoHeight: "h-20 md:h-24" },
  { match: ["savinodelbene", "sabinodelbene"], name: "Savino del Bene", url: "https://www.savinodelbene.com", logoHeight: "h-32 md:h-36" },
  { match: ["solutioma"], name: "Solutioma", url: "https://www.solutioma.com", logoHeight: "h-24 md:h-28" },

  // ── Titanio ──
  { match: ["istobal"], name: "Istobal", url: "https://www.istobal.com", logoHeight: "h-20 md:h-24" },
  { match: ["lemar"], name: "Lemar", url: "https://lemarleben.com" },
  { match: ["metalesa"], name: "Metalesa", url: "https://www.metalesa.com", logoHeight: "h-16 md:h-20" },

  // ── Acero ──
  { match: ["aulatorrecid", "torrecid"], name: "Aula Torrecid", url: "https://www.torrecid.com", logoHeight: "h-32 md:h-36" },
  { match: ["bp", "catedrabpupv", "catedrabp"], name: "Cátedra bp-UPV", url: "https://www.bp.com", logoHeight: "h-20 md:h-24" },
  { match: ["catedrahp"], name: "Cátedra HP", url: "https://www.hp.com", logoHeight: "h-28 md:h-32" },
  {
    match: ["dta", "departamentodetecnologiadelosalimentos", "departamentodetecnologiasdelosalimentos", "departamentodetecnologiadealimentos"],
    name: "Dta UPV",
    url: "https://www.upv.es/entidades/DTEA/index-es.html",
  },
  { match: ["ebara", "evara"], name: "Ebara", url: "https://www.ebara.com", logoHeight: "h-20 md:h-24" },
  { match: ["gonvarri", "gonvarriflinsa"], name: "Gonvarri", url: "https://www.gonvarri.com" },
  { match: ["knipex", "nipex"], name: "Knipex", url: "https://www.knipex.com" },
  { match: ["masterbuilders"], name: "Master Builders", url: "https://master-builders-solutions.com" },
  { match: ["molex"], name: "Molex", url: "https://www.molex.com" },
  { match: ["novaut"], name: "Novaut",url: "https://www.novaut.com" },
  { match: ["rnsinox", "rns"], name: "RNS inox",url: "https://rnsinox.com" },
  { match: ["redbull"], name: "Red Bull", url: "https://www.redbull.com" },
  { match: ["serigrafics", "serigraphics"], name: "Serigrafics", url:"https://www.serigrafics.es" },
  { match: ["sistersoft"], name: "Sister-Soft", url: "https://www.sister-soft.com" },
  { match: ["thyssenkrupp", "thyssenkrup"], name: "thyssenkrupp", url: "https://www.thyssenkrupp.com", logoHeight: "h-20 md:h-24" },
]

export function slugify(value: string): string {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/^\d+[.\s\-_]*/, "")
    .replace(/[^a-z0-9]/g, "")
}

export function getSponsorInfo(folderName: string): SponsorInfo {
  const slug = slugify(folderName)
  const entry = SPONSORS.find((s) => s.match.includes(slug))
  if (entry) {
    const { match, ...info } = entry
    return info
  }
  return { name: folderName.replace(/^\d+[.\s\-_]*/, "") }
}