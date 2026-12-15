"use client"

import { useState } from "react"
import Image from "next/image"
import { Linkedin, Github, ChevronDown, ChevronUp, Trophy } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"
import { useTranslation } from "@/hooks/use-translation"
import { CtaBanner } from "@/components/ui/cta-banner"

type GroupId =
  | "direction"
  | "software"
  | "hardware"
  | "structural"
  | "propulsion"
  | "terrain"
  | "marketing"
  | "partners"

interface TeamMember {
  name: string
  roleKey: string
  isProjectManager?: boolean
  group: GroupId
  degreeKey: string
  image: string
  linkedin?: string
  github?: string
}

// Orden y color de cada grupo \\
// La clave de traducción del título es team.group<Id> → ver i18n \\
const GROUPS: { id: GroupId; labelKey: string }[] = [
  { id: "direction", labelKey: "team.groupDirection" },
  { id: "partners", labelKey: "team.groupPartners" },
  { id: "marketing", labelKey: "team.groupMarketing" },
  { id: "software", labelKey: "team.groupSoftware" },
  { id: "hardware", labelKey: "team.groupHardware" },
  { id: "structural", labelKey: "team.groupStructural" },
  { id: "propulsion", labelKey: "team.groupPropulsion" },
  { id: "terrain", labelKey: "team.groupTerrain" },
]


const currentMembers: TeamMember[] = [
  // Dirección
  {
    name: "Anna Alemany Escrivà",
    roleKey: "team.capitana",
    group: "direction",
    degreeKey: "team.gradoMecanica",
    image: "/equipo/Anna Alemany.jpg",
    linkedin: "https://www.linkedin.com/in/anna-alemany-escriva",
  },
  {
    name: "Enric Solano Peris",
    roleKey: "team.directorTecnico",
    group: "direction",
    degreeKey: "team.gradoMecanica",
    image: "/equipo/Enric Solano.png",
    linkedin: "https://www.linkedin.com/in/quique-solano-peris/",
  },
  // Software
  {
    name: "Ricardo Casasnovas Martín",
    roleKey: "team.projectManager",
    group: "software",
    degreeKey: "team.gradoInformaticaRobotica",
    image: "/equipo/Ricardo Casasnovas.jfif",
    linkedin: "https://www.linkedin.com/in/ricardocasasnovas23/",
    github: "https://github.com/rcasmar2",
  },
  {
    name: "David Bernad López",
    roleKey: "team.miembro",
    group: "software",
    degreeKey: "team.gradoInformaticaRobotica",
    image: "/equipo/David Bernad Lopez.jfif",
    linkedin: "https://www.linkedin.com/in/david-bernad-l%C3%B3pez-83392b289/",
    github: "https://github.com/David32UPV",
  },
  {
    name: "Gonzalo Sáez Pardo",
    roleKey: "team.miembro",
    group: "software",
    degreeKey: "team.gradoTelecomunicaciones",
    image: "/equipo/Gonzalo Saez.jpeg",
    linkedin: "https://www.linkedin.com/in/gonzalo-s%C3%A1ez-pardo/",
    github: "https://github.com/gonse",
  },
  // Hardware
  {
    name: "Vicente Burdeus Sánchez",
    roleKey: "team.projectManager",
    group: "hardware",
    degreeKey: "team.gradoInformaticaRobotica",
    image: "/equipo/Vicente Burdeus.jpg",
    linkedin: "https://www.linkedin.com/in/vburdeus/",
  },
  {
    name: "David Ramón Alamán",
    roleKey: "team.miembro",
    group: "hardware",
    degreeKey: "team.masterTecnologiasIndustriales",
    image: "/equipo/David Ramón Alamán.jpeg",
    linkedin: "https://www.linkedin.com/in/davidramonalaman/",
    github: "https://github.com/David-R-A",
  },
  {
    name: "Marc Antoni Orengo Barrantes",
    roleKey: "team.miembro",
    group: "hardware",
    degreeKey: "team.gradoElectrica",
    image: "/equipo/Marc Antoni Orengo.jpg",
    linkedin: "https://www.linkedin.com/in/marc-antoni",
  },
  // Estructural
  {
    name: "Josías Diego Ágreda Revilla",
    roleKey: "team.projectManager",
    group: "structural",
    degreeKey: "team.gradoMecanica",
    image: "/equipo/Josias Diego Agreda.png",
    linkedin: "https://www.linkedin.com/in/josias-diego-agreda-revilla-2a984635b",
  },
  {
    name: "Àlvar Sánchez Heinen",
    roleKey: "team.miembro",
    group: "structural",
    degreeKey: "team.ingTecnologiasIndustriales",
    image: "/placeholder.svg",
    linkedin: "https://www.linkedin.com/in/alvarsanchez",
  },
  {
    name: "Guillem Blanes Tortajada",
    roleKey: "team.miembro",
    group: "structural",
    degreeKey: "team.gradoMecanica",
    image: "/placeholder.svg",
    linkedin: "https://www.linkedin.com/in/guillem-blanes/",
  },
  {
    name: "Pablo Llácer Torrijo",
    roleKey: "team.miembro",
    group: "structural",
    degreeKey: "team.gradoMecanica",
    image: "/placeholder.svg",
    linkedin: "https://www.linkedin.com/in/pablo-ll%C3%A1cer-torrijo-9a831b1a8",
  },
  // Propulsión
  {
    name: "Radu Andres Ruja Maier",
    roleKey: "team.projectManager",
    group: "propulsion",
    degreeKey: "team.ingTecnologiasIndustriales",
    image: "/equipo/Radu Andres Ruja.jpg",
    linkedin: "https://www.linkedin.com/in/radu-andres-ruja-maier-4b72bb360/",
  },
  {
    name: "Rosario Pérez Morte",
    roleKey: "team.miembro",
    group: "propulsion",
    degreeKey: "team.gradoTecnologiasIndustriales",
    image: "/equipo/Rosario Perez Morte.jpg",
    linkedin: "https://www.linkedin.com/in/rosario-p%C3%A9rez-3506b1299",
  },
  {
    name: "Mateo Llenderrozas López",
    roleKey: "team.miembro",
    group: "propulsion",
    degreeKey: "team.gradoTecnologiasIndustriales",
    image: "/placeholder.svg",
    linkedin: "https://www.linkedin.com/in/mateo-llendenderrozas-l%C3%B3pez-ingeniero-industrial",
  },
  {
    name: "Mario López Sancho",
    roleKey: "team.miembro",
    group: "propulsion",
    degreeKey: "team.gradoTecnologiasIndustriales",
    image: "/placeholder.svg",
    linkedin: "https://www.linkedin.com/in/mario-l%C3%B3pez-sancho-a80491396",
  },
  // Terrenos
  {
    name: "Luis Roger Morro",
    roleKey: "team.miembro",
    group: "terrain",
    degreeKey: "team.gradoGeomatica",
    image: "/equipo/Luis Roger Morro.jpeg",
    linkedin: "https://www.linkedin.com/in/luis-roger-morro-a07b51237",
  },
  // Marketing
  {
    name: "Sandra Villora Parra",
    roleKey: "team.projectManager",
    group: "marketing",
    degreeKey: "team.bellasArtes",
    image: "/equipo/Sandra Villora.jpg",
    linkedin: "https://www.linkedin.com/in/sandra-villora-826589398",
  },
  {
    name: "Emilio Esteban Díaz",
    roleKey: "team.miembro",
    group: "marketing",
    degreeKey: "team.masterTecnologiasIndustriales",
    image: "/equipo/Emilio Esteban Díaz.jpg",
    linkedin: "https://www.linkedin.com/in/emilio-esteban-diaz-11b864364",
  },
  {
    name: "Martín Redondo",
    roleKey: "team.miembro",
    group: "marketing",
    degreeKey: "team.bellasArtes",
    image: "/placeholder.svg",
  },
  // Partners
  {
    name: "Juan José Yáñez Moreno",
    roleKey: "team.miembro",
    group: "partners",
    degreeKey: "team.gradoGeomatica",
    image: "/placeholder.svg",
    linkedin: "https://www.linkedin.com/in/juanjyanez/",
  },
]

const hallOfFameMembers: TeamMember[] = [
  {
    name: "Beatriz de Silva Espinar Hernández",
    roleKey: "team.exCapitana",
    group: "partners",
    degreeKey: "team.gradoObrasPublicas",
    image: "/equipo/Beatriz de Silva.jpeg",
    linkedin: "https://www.linkedin.com/in/beatriz-de-silva-espinar-hern%C3%A1ndez/",
  },
  {
    name: "Francisco Soler Bejarano",
    roleKey: "team.exDirectorTecnico",
    group: "structural",
    degreeKey: "team.gradoObrasPublicas",
    image: "/equipo/Francisco Soler.jpeg",
    linkedin: "https://www.linkedin.com/in/francisco-soler-bejarano-495877331/",
  },
  {
    name: "Mario Sanchis Tormo",
    roleKey: "team.exDirectorOperaciones",
    group: "marketing",
    degreeKey: "team.gradoDiseñoIndustrial",
    image: "/equipo/Mario Sanchis Tormo.jpeg",
    linkedin: "https://www.linkedin.com/in/mariosanchistormo",
  },
  {
    name: "Javier Abío Buendía",
    roleKey: "team.exPmTerrenos",
    group: "terrain",
    degreeKey: "team.gradoObrasPublicas",
    image: "/equipo/Javier Abio Buendia.jpg",
    linkedin: "https://www.linkedin.com/in/javier-ab%C3%ADo-buend%C3%ADa-42151a271/",
  },
  {
    name: "Alejandro Clemente Agulló",
    roleKey: "team.colaborador",
    group: "structural",
    degreeKey: "team.ingTecnologiasIndustriales",
    image: "/equipo/Alejandro Clemente.jpg",
    linkedin: "https://www.linkedin.com/in/alejandro-clemente-agull%C3%B3",
  },
]

function MemberCard({ member, isHallOfFame = false }: { member: TeamMember; isHallOfFame?: boolean }) {
  const { t } = useTranslation()
  const [imgSrc, setImgSrc] = useState(member.image)
  const featured = !isHallOfFame && (member.group === "direction" || member.roleKey === "team.projectManager")

  return (
    <div
      className="overflow-hidden rounded-xl border bg-[#00102e]/70 transition-transform duration-300 hover:-translate-y-1"
      style={{
        borderColor: featured ? "#EEEEEE" : "rgba(125, 185, 242, 0.25)",
        borderTopColor: featured ? "#EEEEEE" : "#7DB9F2",
        borderTopWidth: featured ? 4 : 3,
        boxShadow: featured ? "0 8px 24px rgba(238, 238, 238, 0.12)" : undefined,
      }}
    >
      <div className="relative h-52 overflow-hidden bg-[#00338D]">
        <img
          src={imgSrc}
          alt={member.name}
          loading="lazy"
          className={`h-full w-full object-cover [image-rendering:auto] ${
            imgSrc === "/placeholder.svg" ? "object-center" : "object-top"
          }`}
          onError={() => setImgSrc("/placeholder.svg")}
        />
      </div>

      <div className="p-5">
        <h3 className="font-overpass text-lg font-bold leading-tight text-white">{member.name}</h3>
        <p className="mt-1 text-sm font-semibold text-[#7DB9F2]">
          {t(member.roleKey)}
        </p>

        {!isHallOfFame && (
          <p className="mt-1 text-sm text-white/60">{t(member.degreeKey)}</p>
        )}

        {(member.linkedin || member.github) && (
          <div className="mt-3 flex gap-3">
            {member.linkedin && (
              <a
                href={member.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`LinkedIn de ${member.name}`}
                className="text-white/60 transition-colors hover:text-white"
              >
                <Linkedin className="h-4 w-4" />
              </a>
            )}
            {member.github && (
              <a
                href={member.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`GitHub de ${member.name}`}
                className="text-white/60 transition-colors hover:text-white"
              >
                <Github className="h-4 w-4" />
              </a>
            )}
          </div>
        )}
      </div>
    </div>
  )
}


export default function EquipoPage() {
  const { t } = useTranslation()
  const [hallOpen, setHallOpen] = useState(false)

  const uniqueDegreesCount = new Set(currentMembers.map((m) => m.degreeKey)).size

  const stats = [
  { value: String(currentMembers.length), label: t("stats.members") },
  { value: String(uniqueDegreesCount), label: t("stats.degrees") },
]

   return (
    <div className="py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Cabecera limpia con línea integrada de miembros y titulaciones */}
        <div className="mb-14 text-center">
          <h1 className="font-overpass mb-4 text-4xl font-bold text-[#EEEEEE] sm:text-5xl">
            {t("team.title")}
          </h1>
          <p className="text-lg font-medium text-[#FFED59]">
            {currentMembers.length} {t("stats.members").toLowerCase()} · {uniqueDegreesCount} {t("stats.degrees").toLowerCase()}
          </p>
        </div>
         
         {/* Miembro y titulaciones con un cuadro, espero confirmacion de Ricardo para eliminar o dejar esta */}
         {/* <div className="mx-auto mb-16 grid max-w-md grid-cols-2 gap-5">
           {stats.map((stat) => (
             <div
               key={stat.label}
               className="glass-card border border-[#FFED59]/30 bg-gradient-to-b from-[#001b4d]/80 to-[#000d2a]/90 p-5 text-center shadow-[0_0_20px_rgba(255,237,89,0.08)] transition-all duration-300 hover:border-[#FFED59]/60"
             >
               <div className="font-display mb-1 text-3xl font-bold text-[#FFED59]">
                 {stat.value}
               </div>
               <div className="text-sm font-medium text-[#EEEEEE]/80">
                 {stat.label}
               </div>
             </div>
           ))}
         </div> */}



        {/* Grupos de miembros */}
        <div className="space-y-14">
          {GROUPS.map((group) => {
            const members = currentMembers.filter((m) => m.group === group.id)
            if (members.length === 0) return null

            return (
              <section key={group.id}>
                <div className="mb-8 flex items-center gap-4">
                  <div className="h-px flex-1 bg-sky-400/80" />
                  <h2 className="font-overpass text-lg font-bold text-[#7DB9F2]">
                    {t(group.labelKey)}
                  </h2>
                  <div className="h-px flex-1 bg-[#7DB9F2]/50" />
                </div>
                


                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
                  {members.map((member) => (
                    <MemberCard key={member.name} member={member} />
                  ))}
                </div>
              </section>
            )
          })}
        </div>

        {/* Hall of Fame */}
        <div className="mt-16">
          <button
            onClick={() => setHallOpen((prev) => !prev)}
            aria-expanded={hallOpen}
            className="glass-card group flex w-full items-center justify-between gap-4 p-6 transition-colors hover:border-blue-400/50"
          >
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#2563d9] to-[#00338D]">
                <Trophy className="h-5 w-5 text-white" />
              </div>
              <div className="text-left">
                <h2 className="font-overpass text-xl font-bold text-white">{t("team.hallOfFame")}</h2>
                <p className="mt-0.5 text-sm text-white/70">{t("team.hallOfFameDesc")}</p>
              </div>
            </div>
            {hallOpen ? (
              <ChevronUp className="h-6 w-6 flex-shrink-0 text-white/70" />
            ) : (
              <ChevronDown className="h-6 w-6 flex-shrink-0 text-white/70" />
            )}
          </button>

          <AnimatePresence>
            {hallOpen && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.4, ease: "easeInOut" }}
                className="overflow-hidden"
              >
                <div className="grid grid-cols-1 gap-5 pt-8 sm:grid-cols-2 lg:grid-cols-4">
                  {hallOfFameMembers.map((member) => (
                    <MemberCard key={member.name} member={member} isHallOfFame />
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* CTA para unirse */}
      <div className="mt-20">
        <CtaBanner
          title={t("team.joinCta")}
          description={t("team.joinDescription")}
          buttonLabel={t("team.joinButton")}
          href="https://forms.gle/EjWgqKfQYBbdy6t78"
          external
          pattern="/placeholder-bg.svg"
        />
      </div>
    </div>
  )
}