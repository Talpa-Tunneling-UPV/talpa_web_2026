"use client"

import React from "react"
import Link from "next/link"
import { Construction, ArrowLeft } from "lucide-react"
import { useTranslation } from "@/hooks/use-translation"
import { Footer } from "@/components/layout/footer"
import { PageBackground } from "@/components/layout/page-background"

export default function TuneladoraPage() {
  const { t } = useTranslation()

  return (
    <PageBackground bottomFadeHeight="260px" topFadeHeight="1600px" className="pt-20 flex flex-col min-h-screen">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 flex-1 flex items-center justify-center py-20">
        <div className="max-w-2xl w-full text-center">
          {/* Icono y badge Coming Soon */}
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-[#00338D]/40 border-2 border-[#FFED59]/40 mb-6">
            <Construction className="h-8 w-8 text-[#FFED59]" />
          </div>

          <div className="mb-4">
            <span className="inline-block rounded-full border-2 border-[#FFED59]/50 bg-[#FFED59]/10 px-4 py-1 text-xs font-bold uppercase tracking-widest text-[#FFED59]">
              {t("tunneler.comingsoon")}
            </span>
          </div>

          {/* Título principal */}
          <h1 className="font-overpass text-4xl sm:text-5xl font-bold text-[#EEEEEE] mb-6">
            {t("tunneler.title")}
          </h1>

          {/* Esqueleto visual sutil para la futura estructura */}
          <div className="rounded-2xl border-2 border-white/10 bg-[#000d2a]/60 p-8 mb-10 space-y-4">
            <div className="h-3 w-3/4 mx-auto rounded-full bg-white/10" />
            <div className="h-3 w-1/2 mx-auto rounded-full bg-white/10" />
            <div className="grid grid-cols-3 gap-4 pt-4">
              <div className="h-16 rounded-xl border border-white/10 bg-white/5" />
              <div className="h-16 rounded-xl border border-white/10 bg-white/5" />
              <div className="h-16 rounded-xl border border-white/10 bg-white/5" />
            </div>
          </div>

          {/* Botón de vuelta al inicio con el mismo estilo de animación */}
          <Link
            href="/"
            className="group relative overflow-hidden inline-flex items-center justify-center gap-2 rounded-xl border border-white/20 !bg-[#EEEEEE] px-8 py-3 text-sm font-bold !text-[#00338D] transition-all duration-1000 hover:border-white hover:!bg-[#00338D] hover:!text-[#EEEEEE]"
          >
            <span className="relative z-10 inline-flex items-center gap-2">
              <ArrowLeft className="h-4 w-4 transition-transform duration-500 group-hover:-translate-x-1" />
              <span>{t("pages.backHome")}</span>
            </span>
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/35 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full"
            />
          </Link>
        </div>
      </div>

      <Footer embedded />
    </PageBackground>
  )
}