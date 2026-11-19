"use client"

import { motion } from "framer-motion"
import { Users, Zap, Target, Trophy } from "lucide-react"
import { useTranslation } from "@/hooks/use-translation"

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
    },
  },
}

export function StatsSection() {
  const { t } = useTranslation()
  
  const stats = [
  {
    icon: Users,
    value: "30+",
    label: t("stats.members"),
    description: t("stats.membersDesc"),
  },
  {
    icon: Zap,
    value: "10",
    label: t("stats.subsystems"),
    description: t("stats.subsystemsDesc"),
  },
  {
    icon: Target,
    value: "2027",
    label: t("stats.competition"),
    description: t("stats.competitionDesc"),
  },
  {
    icon: Trophy,
    value: t("stats.editionValue"),
    label: t("stats.edition"),
    description: t("stats.editionDesc"),
  },
]

  return (
    <section className="py-6 mb-20">
      <div className="container mx-auto px-4">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-2 md:grid-cols-4 gap-8"
        >
          {stats.map((stat, index) => (
            <motion.div key={index} variants={itemVariants} className="text-center group">
              <div className="relative mb-4">
                <div className="w-16 h-16 mx-auto bg-gradient-to-br from-[#2563d9] to-[#00338D] rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <stat.icon className="w-8 h-8 text-white" />
                </div>
                <div className="absolute inset-0 w-16 h-16 mx-auto bg-[#00338D] rounded-full blur-xl opacity-20 group-hover:opacity-40 transition-opacity duration-300" />
              </div>

              <motion.div
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                transition={{ delay: 0.3 + index * 0.1, type: "spring", stiffness: 200 }}
                className="font-display text-3xl md:text-4xl font-bold text-white mb-1"
              >
                {stat.value}
              </motion.div>

              <h3 className="text-l font-semibold text-white mb-1">{stat.label}</h3>

              <p className="text-gray-400 text-sm">{stat.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
