"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Linkedin, Github, ChevronDown, ChevronUp, Trophy } from "lucide-react"
import { useTranslation } from "@/hooks/use-translation"
import { motion, AnimatePresence } from "framer-motion"

interface TeamMember {
  name: string
  role: string
  subsystem: string
  degree: string
  image: string
  linkedin?: string
  github?: string
}

const subsystemColors: Record<string, string> = {
  Partners:    "#F59E0B",
  Propulsión:  "#F97316",
  Software:    "#3B82F6",
  Hardware:    "#8B5CF6",
  Estructural: "#10B981",
  Marketing:   "#EC4899",
  Terrenos:    "#14B8A6",
}

const currentMembers: TeamMember[] = [
  // Liderazgo
  {
    name: "Anna Alemany Escrivà",
    role: "Capitana y Directora de Operaciones",
    subsystem: "Partners",
    degree: "Ingeniería Mecánica",
    image: "/equipo/Anna Alemany.jpg",
    linkedin: "https://www.linkedin.com/in/anna-alemany-escriva",
  },
  {
    name: "Enric Solano Peris",
    role: "Director Técnico",
    subsystem: "Propulsión",
    degree: "Ingeniería Mecánica",
    image: "/equipo/Enric Solano.png",
    linkedin: "https://www.linkedin.com/in/quique-solano-peris/",
  },
  // Project Managers
  {
    name: "Ricardo Casasnovas Martín",
    role: "Project Manager",
    subsystem: "Software",
    degree: "Grado en Informática Industrial y Robótica",
    image: "/equipo/Ricardo Casasnovas.jfif",
    linkedin: "https://www.linkedin.com/in/ricardocasasnovas23/",
    github: "https://github.com/rcasmar2",
  },
  {
    name: "Vicente Burdeus Sánchez",
    role: "Project Manager",
    subsystem: "Hardware",
    degree: "Grado en Informática Industrial y Robótica",
    image: "/equipo/Vicente Burdeus.jpg",
    linkedin: "https://www.linkedin.com/in/vburdeus/",
  },
  {
    name: "Josías Diego Ágreda Revilla",
    role: "Project Manager",
    subsystem: "Estructural",
    degree: "Grado en Ingeniería Mecánica",
    image: "/equipo/Josias Diego Agreda.png",
    linkedin: "https://www.linkedin.com/in/josias-diego-agreda-revilla-2a984635b",
  },
  {
    name: "Sandra Villora Parra",
    role: "Project Manager",
    subsystem: "Marketing",
    degree: "Bellas Artes",
    image: "/equipo/Sandra Villora.jpg",
    linkedin: "https://www.linkedin.com/in/sandra-villora-826589398",
  },
  {
    name: "Radu Andres Ruja Maier",
    role: "Project Manager",
    subsystem: "Propulsión",
    degree: "Ingeniería en Tecnologías Industriales",
    image: "/equipo/Radu Andres Ruja.jpg",
    linkedin: "https://www.linkedin.com/in/radu-andres-ruja-maier-4b72bb360/",
  },
  // Miembros
  {
    name: "David Ramón Alamán",
    role: "Miembro",
    subsystem: "Hardware",
    degree: "Máster en Sistemas Embebidos",
    image: "/equipo/David Ramón Alamán.jpeg",
    linkedin: "https://www.linkedin.com/in/davidramonalaman/",
    github: "https://github.com/David-R-A",
  },
  {
    name: "Marc Antoni Orengo Barrantes",
    role: "Miembro",
    subsystem: "Hardware",
    degree: "Grado en Ingeniería Eléctrica",
    image: "/equipo/Marc Antoni Orengo.jpg",
    linkedin: "https://www.linkedin.com/in/marc-antoni",
  },
  {
    name: "David Bernad López",
    role: "Miembro",
    subsystem: "Software",
    degree: "Grado en Informática Industrial y Robótica",
    image: "/equipo/David Bernad Lopez.jfif",
    linkedin: "https://www.linkedin.com/in/david-bernad-l%C3%B3pez-83392b289/",
    github: "https://github.com/David32UPV",
  },
  {
    name: "Gonzalo Sáez Pardo",
    role: "Miembro",
    subsystem: "Software",
    degree: "Grado en Ingeniería de Telecomunicaciones",
    image: "/equipo/Gonzalo Saez.jpeg",
    linkedin: "https://www.linkedin.com/in/gonzalo-s%C3%A1ez-pardo/",
    github: "https://github.com/gonse",
  },
  {
    name: "Luis Roger Morro",
    role: "Miembro",
    subsystem: "Terrenos",
    degree: "Grado en Ingeniería en Geomática y Topografía",
    image: "/equipo/Luis Roger Morro.jpeg",
    linkedin: "https://www.linkedin.com/in/luis-roger-morro-a07b51237",
  },
  {
    name: "Emilio Esteban Díaz",
    role: "Miembro",
    subsystem: "Marketing",
    degree: "Máster en Ingeniería en Tecnologías Industriales",
    image: "/equipo/Emilio Esteban Díaz.jpg",
    linkedin: "https://www.linkedin.com/in/emilio-esteban-diaz-11b864364",
  },
  {
    name: "Rosario Pérez Morte",
    role: "Miembro",
    subsystem: "Propulsión",
    degree: "Grado en Ingeniería en Tecnologías Industriales",
    image: "/equipo/Rosario Perez Morte.jpg",
    linkedin: "https://www.linkedin.com/in/rosario-p%C3%A9rez-3506b1299",
  },
  {
    name: "Àlvar Sánchez Heinen",
    role: "Miembro",
    subsystem: "Estructural",
    degree: "Ingeniería en Tecnologías Industriales",
    image: "/placeholder.svg",
    linkedin: "https://www.linkedin.com/in/alvarsanchez",
  },
  {
    name: "Guillem Blanes Tortajada",
    role: "Miembro",
    subsystem: "Estructural",
    degree: "Grado en Ingeniería Mecánica",
    image: "/placeholder.svg",
    linkedin: "https://www.linkedin.com/in/guillem-blanes/",
  },
  {
    name: "Pablo Llácer Torrijo",
    role: "Miembro",
    subsystem: "Estructural",
    degree: "Ingeniería Mecánica",
    image: "/placeholder.svg",
    linkedin: "https://www.linkedin.com/in/pablo-ll%C3%A1cer-torrijo-9a831b1a8",
  },
  {
    name: "Mateo Llenderrozas López",
    role: "Miembro",
    subsystem: "Propulsión",
    degree: "Grado en Ingeniería en Tecnologías Industriales",
    image: "/placeholder.svg",
    linkedin: "https://www.linkedin.com/in/mateo-llendenderrozas-l%C3%B3pez-ingeniero-industrial",
  },
  {
    name: "Mario López Sancho",
    role: "Miembro",
    subsystem: "Propulsión",
    degree: "Grado en Ingeniería en Tecnologías Industriales",
    image: "/placeholder.svg",
    linkedin: "https://www.linkedin.com/in/mario-l%C3%B3pez-sancho-a80491396",
  },
  {
    name: "Juan José Yáñez Moreno",
    role: "Miembro",
    subsystem: "Partners",
    degree: "Ingeniería en Geomática y Topografía",
    image: "/placeholder.svg",
    linkedin: "https://www.linkedin.com/in/juanjyanez/",
  },
  {
    name: "Martín Redondo",
    role: "Miembro",
    subsystem: "Marketing",
    degree: "Bellas Artes",
    image: "/placeholder.svg",
  },
]

const hallOfFameMembers: TeamMember[] = [
  {
    name: "Beatriz de Silva Espinar Hernández",
    role: "Ex-Capitana del equipo",
    subsystem: "Partners",
    degree: "Ingeniería de Caminos, Canales y Puertos",
    image: "/equipo/Beatriz de Silva.jpeg",
    linkedin: "https://www.linkedin.com/in/beatriz-de-silva-espinar-hern%C3%A1ndez/",
  },
  {
    name: "Francisco Soler Bejarano",
    role: "Ex-Director Técnico",
    subsystem: "Estructural",
    degree: "Ingeniería de Caminos, Canales y Puertos",
    image: "/equipo/Francisco Soler.jpeg",
    linkedin: "https://www.linkedin.com/in/francisco-soler-bejarano-495877331/",
  },
  {
    name: "Mario Sanchis Tormo",
    role: "Ex-Director de Operaciones",
    subsystem: "Marketing",
    degree: "Grado en Diseño Industrial",
    image: "/equipo/Mario Sanchis Tormo.jpeg",
    linkedin: "https://www.linkedin.com/in/mariosanchistormo",
  },
  {
    name: "Javier Abío Buendía",
    role: "Ex-Project Manager de Terrenos",
    subsystem: "Terrenos",
    degree: "Máster en Ingeniería de Caminos, Canales y Puertos",
    image: "/equipo/Javier Abio Buendia.jpg",
    linkedin: "https://www.linkedin.com/in/javier-ab%C3%ADo-buend%C3%ADa-42151a271/",
  },
  {
    name: "Alejandro Clemente Agulló",
    role: "Colaborador",
    subsystem: "Estructural",
    degree: "Ingeniería en Tecnologías Industriales",
    image: "/equipo/Alejandro Clemente.jpe",
    linkedin: "https://www.linkedin.com/in/alejandro-clemente-agull%C3%B3",
  },
]

function MemberCard({ member }: { member: TeamMember }) {
  const color = subsystemColors[member.subsystem] ?? "#6B7280"

  return (
    <Card className="glass-card border-white/10 hover:border-white/30 transition-all duration-300 hover:scale-105">
      <CardContent className="p-6">
        <div className="relative mb-4">
          <div className="w-full h-48 rounded-lg overflow-hidden bg-gray-800">
            <img
              src={member.image}
              alt={member.name}
              className="w-full h-full object-cover object-top"
              onError={(e) => {
                const target = e.target as HTMLImageElement
                target.src = "/placeholder.svg"
              }}
            />
          </div>
          <div className="absolute top-2 right-2">
            <Badge
              className="text-xs"
              style={{
                backgroundColor: color + "25",
                color: color,
                border: `1px solid ${color}40`,
              }}
            >
              {member.subsystem}
            </Badge>
          </div>
        </div>

        <div className="space-y-2">
          <div>
            <h3 className="font-overpass font-bold text-lg leading-tight">{member.name}</h3>
            <p className="font-semibold text-sm mt-1" style={{ color }}>{member.role}</p>
            <p className="text-white/60 text-sm mt-1">{member.degree}</p>
          </div>

          <div className="flex space-x-2 pt-1">
            {member.linkedin && (
              <Button size="sm" variant="ghost" className="p-2 hover:bg-white/10" asChild>
                <a href={member.linkedin} target="_blank" rel="noopener noreferrer">
                  <Linkedin className="h-4 w-4" />
                </a>
              </Button>
            )}
            {member.github && (
              <Button size="sm" variant="ghost" className="p-2 hover:bg-white/10" asChild>
                <a href={member.github} target="_blank" rel="noopener noreferrer">
                  <Github className="h-4 w-4" />
                </a>
              </Button>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

export default function EquipoPage() {
  const { t } = useTranslation()
  const [hallOpen, setHallOpen] = useState(false)

  return (
    <div className="min-h-screen py-20 bg-gradient-to-b from-black to-gray-900">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="font-overpass text-4xl sm:text-5xl font-bold mb-6">{t("team.title")}</h1>
          <p className="text-xl text-white/80 max-w-3xl mx-auto">{t("team.subtitle")}</p>
        </div>

        {/* Estadísticas */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
          <div className="glass-card p-6 text-center">
            <div className="text-3xl font-bold text-[#00338d] mb-2">21</div>
            <div className="text-white/70">{t("stats.members")}</div>
          </div>
          <div className="glass-card p-6 text-center">
            <div className="text-3xl font-bold text-[#00338d] mb-2">7</div>
            <div className="text-white/70">{t("stats.subsystems")}</div>
          </div>
          <div className="glass-card p-6 text-center">
            <div className="text-3xl font-bold text-[#00338d] mb-2">10+</div>
            <div className="text-white/70">{t("stats.degrees")}</div>
          </div>
          <div className="glass-card p-6 text-center">
            <div className="text-3xl font-bold text-[#00338d] mb-2">2026</div>
            <div className="text-white/70">{t("stats.competition")}</div>
          </div>
        </div>

        {/* Grid de miembros actuales */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {currentMembers.map((member) => (
            <MemberCard key={member.name} member={member} />
          ))}
        </div>

        {/* Hall of Fame */}
        <div className="mt-20">
          <button
            onClick={() => setHallOpen((prev) => !prev)}
            className="w-full flex items-center justify-between gap-4 glass-card p-6 border border-white/10 hover:border-yellow-400/40 transition-all duration-300 group rounded-xl"
          >
            <div className="flex items-center gap-4">
              <Trophy className="h-7 w-7 text-yellow-400 flex-shrink-0" />
              <div className="text-left">
                <h2 className="font-overpass text-2xl font-bold text-yellow-400">Hall of Fame</h2>
                <p className="text-white/60 text-sm mt-0.5">
                  Miembros y colaboradores que dejaron huella en Talpa Tunneling UPV
                </p>
              </div>
            </div>
            {hallOpen
              ? <ChevronUp className="h-6 w-6 text-yellow-400 flex-shrink-0" />
              : <ChevronDown className="h-6 w-6 text-yellow-400 flex-shrink-0" />
            }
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
                <div className="pt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {hallOfFameMembers.map((member) => (
                    <MemberCard key={member.name} member={member} />
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* CTA para unirse */}
        <div className="text-center mt-16">
          <div className="glass-card p-8 max-w-2xl mx-auto">
            <h2 className="font-overpass text-2xl font-bold mb-4">{t("team.joinCta")}</h2>
            <p className="text-white/80 mb-6">{t("team.joinDescription")}</p>
            <Button asChild className="btn-primary">
              <a
                href="https://docs.google.com/forms/d/e/1FAIpQLSdyjIfYQlXzuvfqzczbDjWh75WYl4gSYObInoUT2xMlE8WrBg/viewform?pli=1"
                target="_blank"
                rel="noopener noreferrer"
              >
                {t("team.joinButton")}
              </a>
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
