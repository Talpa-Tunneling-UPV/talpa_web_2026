"use client"

import { CookieSettings } from "@/components/layout/cookie-banner"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Cookie, Shield, BarChart3, Info, ArrowLeft } from "lucide-react"
import Link from "next/link"
import { useTranslation } from "react-i18next"
import { PageBackground } from "@/components/layout/page-background"
import { Footer } from "@/components/layout/footer"

export default function CookiesPage() {
  const { t } = useTranslation()

  return (
    <PageBackground>
      <div className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-16">
          <div className="flex justify-center mb-6">
            <div className="p-4 rounded-full bg-[#00338d]/20 border border-[#00338d]/30">
              <Cookie className="h-12 w-12 text-[#00338d]" />
            </div>
          </div>
          <h1 className="font-overpass text-4xl sm:text-5xl font-bold mb-6">
            {t("cookies.title")}
          </h1>
          <p className="text-xl text-white/80 max-w-3xl mx-auto">
            {t("cookies.subtitle")}
          </p>
          <div className="mt-4">
            <Badge variant="secondary" className="bg-white/10 text-white/80">
              {t("cookies.gdprCompliance")}
            </Badge>
          </div>
        </div>

        <div className="max-w-4xl mx-auto space-y-8">
          {/* Navegación */}
          <div className="flex items-center gap-4 mb-8">
            <Button asChild variant="outline" size="sm" className="border-white/30 hover:bg-white/10">
              <Link href="/">
                <ArrowLeft className="h-4 w-4 mr-2" />
                {t("cookies.backToHome")}
              </Link>
            </Button>
          </div>

          {/* Información sobre cookies */}
          <Card className="glass-card border-white/10">
            <CardHeader>
              <CardTitle className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-[#00338d]/20">
                  <Info className="h-5 w-5 text-[#00338d]" />
                </div>
                {t("cookies.whatAreCookies")}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-white/80">
                {t("cookies.whatAreCookiesDesc")}
              </p>

              <div className="grid md:grid-cols-3 gap-4 mt-6">
                <div className="p-4 rounded-lg bg-green-500/10 border border-green-500/20">
                  <div className="flex items-center gap-2 mb-2">
                    <Shield className="h-4 w-4 text-green-400" />
                    <h4 className="font-semibold text-green-200">{t("cookies.necessary")}</h4>
                  </div>
                  <p className="text-green-100/80 text-sm">
                    {t("cookies.necessaryDesc")}
                  </p>
                </div>

                <div className="p-4 rounded-lg bg-blue-500/10 border border-blue-500/20">
                  <div className="flex items-center gap-2 mb-2">
                    <BarChart3 className="h-4 w-4 text-blue-400" />
                    <h4 className="font-semibold text-blue-200">{t("cookies.analytics")}</h4>
                  </div>
                  <p className="text-blue-100/80 text-sm">
                    {t("cookies.analyticsDesc")}
                  </p>
                </div>

                <div className="p-4 rounded-lg bg-purple-500/10 border border-purple-500/20">
                  <div className="flex items-center gap-2 mb-2">
                    <Cookie className="h-4 w-4 text-purple-400" />
                    <h4 className="font-semibold text-purple-200">{t("cookies.marketing")}</h4>
                  </div>
                  <p className="text-purple-100/80 text-sm">
                    {t("cookies.marketingDesc")}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Configuración de cookies */}
          <CookieSettings />

          {/* Información adicional */}
          <Card className="glass-card border-white/10">
            <CardHeader>
              <CardTitle>{t("cookies.additionalInfo")}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-semibold text-white mb-3">{t("cookies.thirdPartyCookies")}</h4>
                  <p className="text-white/80 text-sm mb-4">
                    {t("cookies.thirdPartyCookiesDesc")}
                  </p>
                  <ul className="space-y-2 text-white/70 text-sm">
                    <li className="flex items-start gap-2">
                      <span className="text-[#00338d] mt-1">•</span>
                      {t("cookies.thirdPartyGoogleAnalytics")}
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-[#00338d] mt-1">•</span>
                      {t("cookies.thirdPartySocialMedia")}
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-[#00338d] mt-1">•</span>
                      {t("cookies.thirdPartyMapsForms")}
                    </li>
                  </ul>
                </div>

                <div>
                  <h4 className="font-semibold text-white mb-3">{t("cookies.browserManagement")}</h4>
                  <p className="text-white/80 text-sm mb-4">
                    {t("cookies.browserManagementDesc")}
                  </p>
                  <ul className="space-y-2 text-white/70 text-sm">
                    <li className="flex items-start gap-2">
                      <span className="text-[#00338d] mt-1">•</span>
                      {t("cookies.browserBlockAll")}
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-[#00338d] mt-1">•</span>
                      {t("cookies.browserDeleteExisting")}
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-[#00338d] mt-1">•</span>
                      {t("cookies.browserNotifications")}
                    </li>
                  </ul>
                </div>
              </div>

              <div className="p-4 rounded-lg bg-amber-500/10 border border-amber-500/20 mt-6">
                <div className="flex items-start gap-3">
                  <Info className="h-5 w-5 text-amber-500 mt-0.5" />
                  <div>
                    <h4 className="font-semibold text-amber-200 mb-2">{t("cookies.importantNote")}</h4>
                    <p className="text-amber-100/80 text-sm">
                      {t("cookies.importantNoteDesc")}
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Enlaces relacionados */}
          <Card className="glass-card border-white/10">
            <CardHeader>
              <CardTitle>{t("cookies.moreInfo")}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button asChild variant="outline" className="border-white/30 hover:bg-white/10">
                  <Link href="/privacidad">
                    <Shield className="h-4 w-4 mr-2" />
                    {t("cookies.privacyPolicy")}
                  </Link>
                </Button>
                <Button asChild variant="outline" className="border-white/30 hover:bg-white/10">
                  <Link href="/terminos">
                    <Cookie className="h-4 w-4 mr-2" />
                    {t("cookies.termsAndConditions")}
                  </Link>
                </Button>
                <Button asChild variant="outline" className="border-white/30 hover:bg-white/10">
                  <Link href="/contacto">
                    <Info className="h-4 w-4 mr-2" />
                    {t("cookies.contact")}
                  </Link>
                </Button>
              </div>
            </CardContent>
            </Card>
          </div>
        </div>
      </div>
      <Footer embedded />
    </PageBackground>
  )
}
