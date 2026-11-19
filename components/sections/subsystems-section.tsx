"use client"

import { motion } from "framer-motion"
import { Users, Megaphone, Zap, Wrench, Drill, Wind, Mountain, Shield, Bot, Cpu } from "lucide-react"
import { useTranslation } from "@/hooks/use-translation"

export function SubsystemsSection() {
  const { t } = useTranslation()
  
  const subsystems = [
    {
      id: "partners",
      name: t("subsystems.partners"),
      icon: Users,
      description: t("subsystems.partnersDesc"),
      color: "#4F7DF3",
    },
    {
      id: "marketing",
      name: t("subsystems.marketing"),
      icon: Megaphone,
      description: t("subsystems.marketingDesc"),
      color: "#3B82F6",
    },
    {
      id: "propulsion",
      name: t("subsystems.propulsion"),
      icon: Zap,
      description: t("subsystems.propulsionDesc"),
      color: "#10B981",
    },
    {
      id: "structural",
      name: t("subsystems.structural"),
      icon: Wrench,
      description: t("subsystems.structuralDesc"),
      color: "#F59E0B",
    },
    {
      id: "cutting",
      name: t("subsystems.cutting"),
      icon: Drill,
      description: t("subsystems.cuttingDesc"),
      color: "#EF4444",
    },
    {
      id: "ventilation",
      name: t("subsystems.ventilation"),
      icon: Wind,
      description: t("subsystems.ventilationDesc"),
      color: "#8B5CF6",
    },
    {
      id: "terrain",
      name: t("subsystems.terrain"),
      icon: Mountain,
      description: t("subsystems.terrainDesc"),
      color: "#84CC16",
    },
    {
      id: "containment",
      name: t("subsystems.containment"),
      icon: Shield,
      description: t("subsystems.containmentDesc"),
      color: "#06B6D4",
    },
    {
      id: "automation",
      name: t("subsystems.automation"),
      icon: Bot,
      description: t("subsystems.automationDesc"),
      color: "#EC4899",
    },
    {
      id: "electrical",
      name: t("subsystems.electrical"),
      icon: Cpu,
      description: t("subsystems.electricalDesc"),
      color: "#F97316",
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

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-5">
          {subsystems.map((subsystem, index) => (
            <motion.div
              key={subsystem.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.08 }}
              className="group h-full rounded-2xl border border-white/10 bg-[#001446]/25 p-6 text-center backdrop-blur-sm transition-colors duration-300 hover:bg-[#001446]/40"
              style={{ borderTopWidth: 4, borderTopColor: subsystem.color }}
            >
              <div
                className="w-14 h-14 mx-auto mb-4 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300"
                style={{ backgroundColor: `${subsystem.color}26` }}
              >
                <subsystem.icon className="w-7 h-7" style={{ color: subsystem.color }} />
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