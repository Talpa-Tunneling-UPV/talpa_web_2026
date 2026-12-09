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
  role: string
  group: GroupId
  degree: string
  image: string
  linkedin?: string
  github?: string
}

// Orden y color de cada grupo \\
// La clave de traducción del título es team.group<Id> → ver i18n \\
const GROUPS: { id: GroupId; color: string; labelKey: string }[] = [
  { id: "direction", color: "#E5B345", labelKey: "team.groupDirection" },
  { id: "software", color: "#7DB9F2", labelKey: "team.groupSoftware" },
  { id: "hardware", color: "#7DB9F2", labelKey: "team.groupHardware" },
  { id: "structural", color: "#B8C0D8", labelKey: "team.groupStructural" },
  { id: "propulsion", color: "#B8C0D8", labelKey: "team.groupPropulsion" },
  { id: "terrain", color: "#8E9BB8", labelKey: "team.groupTerrain" },
  { id: "marketing", color: "#E8667F", labelKey: "team.groupMarketing" },
  { id: "partners", color: "#E8667F", labelKey: "team.groupPartners" },
]

const GROUP_COLOR = Object.fromEntries(GROUPS.map((g) => [g.id, g.color])) as Record<GroupId, string>

const currentMembers: TeamMember[] = [
  // Dirección
  {
    name: "Anna Alemany Escrivà",
    role: "Capitana y Directora de Operaciones",
    group: "direction",
    degree: "Ingeniería Mecánica",
    image: "/equipo/Anna Alemany.jpg",
    linkedin: "https://www.linkedin.com/in/anna-alemany-escriva",
  },
  {
    name: "Enric Solano Peris",
    role: "Director Técnico",
    group: "direction",
    degree: "Ingeniería Mecánica",
    image: "/equipo/Enric Solano.png",
    linkedin: "https://www.linkedin.com/in/quique-solano-peris/",
  },
  // Software
  {
    name: "Ricardo Casasnovas Martín",
    role: "Project Manager",
    group: "software",
    degree: "Grado en Informática Industrial y Robótica",
    image: "/equipo/Ricardo Casasnovas.jfif",
    linkedin: "https://www.linkedin.com/in/ricardocasasnovas23/",
    github: "https://github.com/rcasmar2",
  },
  {
    name: "David Bernad López",
    role: "Miembro",
    group: "software",
    degree: "Grado en Informática Industrial y Robótica",
    image: "/equipo/David Bernad Lopez.jfif",
    linkedin: "https://www.linkedin.com/in/david-bernad-l%C3%B3pez-83392b289/",
    github: "https://github.com/David32UPV",
  },
  {
    name: "Gonzalo Sáez Pardo",
    role: "Miembro",
    group: "software",
    degree: "Grado en Ing. de Telecomunicaciones",
    image: "/equipo/Gonzalo Saez.jpeg",
    linkedin: "https://www.linkedin.com/in/gonzalo-s%C3%A1ez-pardo/",
    github: "https://github.com/gonse",
  },
  // Hardware
  {
    name: "Vicente Burdeus Sánchez",
    role: "Project Manager",
    group: "hardware",
    degree: "Grado en Informática Industrial y Robótica",
    image: "/equipo/Vicente Burdeus.jpg",
    linkedin: "https://www.linkedin.com/in/vburdeus/",
  },
  {
    name: "David Ramón Alamán",
    role: "Miembro",
    group: "hardware",
    degree: "Máster en Sistemas Embebidos",
    image: "/equipo/David Ramón Alamán.jpeg",
    linkedin: "https://www.linkedin.com/in/davidramonalaman/",
    github: "https://github.com/David-R-A",
  },
  {
    name: "Marc Antoni Orengo Barrantes",
    role: "Miembro",
    group: "hardware",
    degree: "Grado en Ing. Eléctrica",
    image: "/equipo/Marc Antoni Orengo.jpg",
    linkedin: "https://www.linkedin.com/in/marc-antoni",
  },
  // Estructural
  {
    name: "Josías Diego Ágreda Revilla",
    role: "Project Manager",
    group: "structural",
    degree: "Grado en Ing. Mecánica",
    image: "/equipo/Josias Diego Agreda.png",
    linkedin: "https://www.linkedin.com/in/josias-diego-agreda-revilla-2a984635b",
  },
  {
    name: "Àlvar Sánchez Heinen",
    role: "Miembro",
    group: "structural",
    degree: "Ing. en Tecnologías Industriales",
    image: "/placeholder.svg",
    linkedin: "https://www.linkedin.com/in/alvarsanchez",
  },
  {
    name: "Guillem Blanes Tortajada",
    role: "Miembro",
    group: "structural",
    degree: "Grado en Ing. Mecánica",
    image: "/placeholder.svg",
    linkedin: "https://www.linkedin.com/in/guillem-blanes/",
  },
  {
    name: "Pablo Llácer Torrijo",
    role: "Miembro",
    group: "structural",
    degree: "Ingeniería Mecánica",
    image: "/placeholder.svg",
    linkedin: "https://www.linkedin.com/in/pablo-ll%C3%A1cer-torrijo-9a831b1a8",
  },
  // Propulsión
  {
    name: "Radu Andres Ruja Maier",
    role: "Project Manager",
    group: "propulsion",
    degree: "Ing. en Tecnologías Industriales",
    image: "/equipo/Radu Andres Ruja.jpg",
    linkedin: "https://www.linkedin.com/in/radu-andres-ruja-maier-4b72bb360/",
  },
  {
    name: "Rosario Pérez Morte",
    role: "Miembro",
    group: "propulsion",
    degree: "Grado en Tecnologías Industriales",
    image: "/equipo/Rosario Perez Morte.jpg",
    linkedin: "https://www.linkedin.com/in/rosario-p%C3%A9rez-3506b1299",
  },
  {
    name: "Mateo Llenderrozas López",
    role: "Miembro",
    group: "propulsion",
    degree: "Grado en Tecnologías Industriales",
    image: "/placeholder.svg",
    linkedin: "https://www.linkedin.com/in/mateo-llendenderrozas-l%C3%B3pez-ingeniero-industrial",
  },
  {
    name: "Mario López Sancho",
    role: "Miembro",
    group: "propulsion",
    degree: "Grado en Tecnologías Industriales",
    image: "/placeholder.svg",
    linkedin: "https://www.linkedin.com/in/mario-l%C3%B3pez-sancho-a80491396",
  },
  // Terrenos
  {
    name: "Luis Roger Morro",
    role: "Miembro",
    group: "terrain",
    degree: "Grado en Geomática y Topografía",
    image: "/equipo/Luis Roger Morro.jpeg",
    linkedin: "https://www.linkedin.com/in/luis-roger-morro-a07b51237",
  },
  // Marketing
  {
    name: "Sandra Villora Parra",
    role: "Project Manager",
    group: "marketing",
    degree: "Bellas Artes",
    image: "/equipo/Sandra Villora.jpg",
    linkedin: "https://www.linkedin.com/in/sandra-villora-826589398",
  },
  {
    name: "Emilio Esteban Díaz",
    role: "Miembro",
    group: "marketing",
    degree: "Máster en Tecnologías Industriales",
    image: "/equipo/Emilio Esteban Díaz.jpg",
    linkedin: "https://www.linkedin.com/in/emilio-esteban-diaz-11b864364",
  },
  {
    name: "Martín Redondo",
    role: "Miembro",
    group: "marketing",
    degree: "Bellas Artes",
    image: "/placeholder.svg",
  },
  // Partners
  {
    name: "Juan José Yáñez Moreno",
    role: "Miembro",
    group: "partners",
    degree: "Ing. en Geomática y Topografía",
    image: "/placeholder.svg",
    linkedin: "https://www.linkedin.com/in/juanjyanez/",
  },
]

const hallOfFameMembers: TeamMember[] = [
  {
    name: "Beatriz de Silva Espinar Hernández",
    role: "Ex-Capitana del equipo",
    group: "partners",
    degree: "Ingeniería de Caminos, Canales y Puertos",
    image: "/equipo/Beatriz de Silva.jpeg",
    linkedin: "https://www.linkedin.com/in/beatriz-de-silva-espinar-hern%C3%A1ndez/",
  },
  {
    name: "Francisco Soler Bejarano",
    role: "Ex-Director Técnico",
    group: "structural",
    degree: "Ingeniería de Caminos, Canales y Puertos",
    image: "/equipo/Francisco Soler.jpeg",
    linkedin: "https://www.linkedin.com/in/francisco-soler-bejarano-495877331/",
  },
  {
    name: "Mario Sanchis Tormo",
    role: "Ex-Director de Operaciones",
    group: "marketing",
    degree: "Grado en Diseño Industrial",
    image: "/equipo/Mario Sanchis Tormo.jpeg",
    linkedin: "https://www.linkedin.com/in/mariosanchistormo",
  },
  {
    name: "Javier Abío Buendía",
    role: "Ex-Project Manager de Terrenos",
    group: "terrain",
    degree: "Máster en Ingeniería de Caminos, Canales y Puertos",
    image: "/equipo/Javier Abio Buendia.jpg",
    linkedin: "https://www.linkedin.com/in/javier-ab%C3%ADo-buend%C3%ADa-42151a271/",
  },
  {
    name: "Alejandro Clemente Agulló",
    role: "Colaborador",
    group: "structural",
    degree: "Ingeniería en Tecnologías Industriales",
    image: "/equipo/Alejandro Clemente.jpe",
    linkedin: "https://www.linkedin.com/in/alejandro-clemente-agull%C3%B3",
  },
]

function MemberCard({ member }: { member: TeamMember }) {
  const [imgSrc, setImgSrc] = useState(member.image)
  const color = GROUP_COLOR[member.group]
  // Dirección y Project Managers van destacados (borde completo con el color del grupo)
  const featured = member.group === "direction" || member.role === "Project Manager"

  return (
    <div
      className="overflow-hidden rounded-xl border bg-[#00102e]/70 transition-transform duration-300 hover:-translate-y-1"
      style={{
        borderColor: featured ? color : "rgba(255,255,255,0.15)",
        borderTopColor: color,
        borderTopWidth: featured ? 4 : 2,
        boxShadow: featured ? `0 8px 24px ${color}22` : undefined,
      }}
    >
      <div className="relative h-52 overflow-hidden bg-[#00338D]">
        <img
          src={imgSrc}
          alt={member.name}
          loading="lazy"
          className={`h-full w-full object-cover [image-rendering:auto] ${imgSrc === "/placeholder.svg" ? "object-center" : "object-top"
            }`}
          onError={() => setImgSrc("/placeholder.svg")}
        />
      </div>

      <div className="p-5">
        <h3 className="font-overpass text-lg font-bold leading-tight text-white">{member.name}</h3>
        <p className="mt-1 text-sm font-semibold" style={{ color }}>
          {member.role}
        </p>
        <p className="mt-1 text-xs text-white/70">{member.degree}</p>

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

  const divisions = GROUPS.filter((g) => g.id !== "direction").length

  const stats = [
    { value: String(currentMembers.length), label: t("stats.members") },
    { value: String(divisions), label: t("stats.subsystems") },
    { value: "10+", label: t("stats.degrees") },
    { value: "2026", label: t("stats.competition") },
  ]

  return (
    <div className="py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Cabecera */}
        <div className="mb-14 text-center">
          <h1 className="font-overpass mb-6 text-4xl font-bold sm:text-5xl">{t("team.title")}</h1>
          <p className="mx-auto max-w-3xl text-xl text-white/80">{t("team.subtitle")}</p>
        </div>

        {/* Estadísticas */}
        <div className="mb-16 grid grid-cols-2 gap-5 md:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label} className="glass-card p-5 text-center">
              <div className="font-display mb-1 text-3xl font-bold text-white">{stat.value}</div>
              <div className="text-sm text-white/70">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Grupos de miembros */}
        <div className="space-y-14">
          {GROUPS.map((group) => {
            const members = currentMembers.filter((m) => m.group === group.id)
            if (members.length === 0) return null

            return (
              <section key={group.id}>
                <div className="mb-8 flex items-center gap-4">
                  <div className="h-px flex-1" style={{ backgroundColor: `${group.color}80` }} />
                  <h2 className="font-overpass text-lg font-bold" style={{ color: group.color }}>
                    {t(group.labelKey)}
                  </h2>
                  <div className="h-px flex-1" style={{ backgroundColor: `${group.color}80` }} />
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
                    <MemberCard key={member.name} member={member} />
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