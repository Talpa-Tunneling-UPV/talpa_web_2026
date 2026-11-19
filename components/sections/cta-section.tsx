"use client"

import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { ArrowRight, Users, Briefcase } from "lucide-react"
import Link from "next/link"
import { useTranslation } from "@/hooks/use-translation"

export function CTASection() {
  const { t } = useTranslation()

  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-2xl md:text-3xl font-bold text-white mb-5"
          >
            {t("cta.title")}
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-lg text-white/90 mb-10 leading-relaxed"
          >
            {t("cta.description")}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-6 justify-center items-center"
          >
            <Button
              asChild
              size="lg"
              className="bg-white text-[#00338D] hover:bg-gray-100 px-8 py-4 text-lg font-semibold group"
            >
              <Link href="https://forms.gle/EjWgqKfQYBbdy6t78" target="_blank" rel="noopener noreferrer">
                <Users className="mr-2 w-5 h-5" />
                {t("cta.joinStudent")}
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </Button>

            <Button
              asChild
              variant="outline"
              size="lg"
              className="bg-white/05 backdrop-blur-sm border-white/40 text-white hover:bg-white hover:text-[#00338D] px-8 py-4 text-lg font-semibold group transition-colors"
            >
              <Link href="/contacto">
                <Briefcase className="mr-2 w-5 h-5" />
                {t("cta.collaborateCompany")}
              </Link>
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  )
}