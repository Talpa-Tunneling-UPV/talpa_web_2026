"use client"

import { motion } from "framer-motion"
import { Users, Megaphone, Zap, Mountain } from "lucide-react"
import { useTranslation } from "@/hooks/use-translation"
import Image from "next/image"
import type { LucideIcon } from "lucide-react"

type Subsystem = {
  id: string
  name: string
  icon?: LucideIcon
  image?: string
  description: string
  accent: string
}

export function SubsystemsSection() {
  const { t } = useTranslation()

  const subsystems: Subsystem[] = [
    {
      id: "partners",
      name: t("subsystems.partners"),
      icon: Users, // Mantener personas
      description: t("subsystems.partnersDesc"),
      accent: "#7DB9F2",
    },
    {
      id: "marketing",
      name: t("subsystems.marketing"),
      icon: Megaphone, // Mantener megáfono
      description: t("subsystems.marketingDesc"),
      accent: "#7DB9F2",
    },
    {
      id: "software",
      name: t("subsystems.software"),
      image: "/software.png",
      description: t("subsystems.softwareDesc"),
      accent: "#7DB9F2",
    },
    {
      id: "hardware",
      name: t("subsystems.hardware"),
      icon: Zap,
      description: t("subsystems.hardwareDesc"),
      accent: "#7DB9F2",
    },
    {
      id: "structural",
      name: t("subsystems.structural"),
      image: "/corona.png",
      description: t("subsystems.structuralDesc"),
      accent: "#7DB9F2",
    },
    {
      id: "propulsion",
      name: t("subsystems.propulsion"),
      image: "/propulsion.png",
      description: t("subsystems.propulsionDesc"),
      accent: "#7DB9F2",
    },
    {
      id: "terrain",
      name: t("subsystems.terrain"),
      icon: Mountain, // Mantener montaña
      description: t("subsystems.terrainDesc"),
      accent: "#7DB9F2",
    },
  ];

  return (
    <section className="py-16">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-14"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-5">{t("subsystems.title")}</h2>
          <p className="text-lg md:text-xl text-white/90 max-w-3xl mx-auto">
            {t("subsystems.description")}
          </p>
        </motion.div>

        <div className="flex flex-wrap justify-center items-stretch gap-5">
          {subsystems.map((subsystem, index) => (
            <motion.div
              key={subsystem.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.08 }}
              className="group w-full sm:w-[calc(50%-10px)] lg:w-[calc(33.333%-13.34px)] xl:w-[calc(25%-15px)] rounded-2xl border border-white/10 bg-[#001446]/25 p-6 text-center backdrop-blur-sm transition-colors duration-300 hover:bg-[#001446]/40"
              style={{ borderTopWidth: 4, borderTopColor: subsystem.accent }}
            >
              <div
                className="w-14 h-14 mx-auto mb-4 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300"
                style={{ backgroundColor: `${subsystem.accent}26` }}
              >
                {subsystem.image ? (
                  <div
                    role="img"
                    aria-label={subsystem.name}
                    className="w-8 h-8"
                    style={{
                      backgroundColor: subsystem.accent,
                      maskImage: `url(${subsystem.image})`,
                      WebkitMaskImage: `url(${subsystem.image})`,
                      maskRepeat: "no-repeat",
                      WebkitMaskRepeat: "no-repeat",
                      maskPosition: "center",
                      WebkitMaskPosition: "center",
                      maskSize: "contain",
                      WebkitMaskSize: "contain",
                    }}
                  />
                ) : subsystem.icon ? (
                  <subsystem.icon
                    className="w-7 h-7"
                    style={{ color: subsystem.accent }}
                  />
                ) : null}
              </div>

              <h3 className="text-base font-bold text-white mb-2">{subsystem.name}</h3>

              <p className="text-sm text-white/70 leading-relaxed">{subsystem.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}