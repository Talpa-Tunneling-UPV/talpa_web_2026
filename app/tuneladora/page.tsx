"use client"

import React, {useState} from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Download, FileText, Globe } from "lucide-react"
import { getPdfPath } from "@/lib/assets"
import { useTranslation } from "@/hooks/use-translation"
import { Tunneler3DModel } from "@/components/ui/tunneler-3d-model"
import { Footer } from "@/components/layout/footer"
import { PageBackground } from "@/components/layout/page-background"
import { CtaBanner } from "@/components/ui/cta-banner"


export default function TuneladoraPage() {
  const { t } = useTranslation()

  const specs = [
    { label: t("tunneler.diameter"), value: "0.6 m", icon: "📏" },
    { label: t("tunneler.material"), value: "Acero S275", icon: "⚙️" },
    { label: t("tunneler.torque"), value: "10 kN·m", icon: "🔧" },
    { label: t("tunneler.speed"), value: "18 m/h", icon: "🚀" },
    { label: t("tunneler.power"), value: "100 kW", icon: "⚡" },
    { label: t("tunneler.motor"), value: "136 CV", icon: "🔋" },
  ]

  const components = [
    {
      name: t("tunneler.cuttingHead"),
      description: t("tunneler.cuttingHeadDesc"),
      subsystem: t("tunneler.cuttingExcavation"),
    },
    {
      name: t("tunneler.propulsionSystem"),
      description: t("tunneler.propulsionSystemDesc"),
      subsystem: t("tunneler.propulsionTitle"),
    },
    {
      name: t("tunneler.structuralChassis"),
      description: t("tunneler.structuralChassisDesc"),
      subsystem: t("tunneler.structuralDesign"),
    },
    {
      name: t("tunneler.evacuationSystem"),
      description: t("tunneler.evacuationSystemDesc"),
      subsystem: t("tunneler.materialHandlingTitle"),
    },
    {
      name: t("tunneler.controlSystem"),
      description: t("tunneler.controlSystemDesc"),
      subsystem: t("tunneler.automationTitle"),
    },
    {
      name: t("tunneler.electricalFeeding"),
      description: t("tunneler.electricalFeedingDesc"),
      subsystem: t("tunneler.electricalSystems"),
    },
  ]

  const dossierEs = getPdfPath("Dossier Talpa Tunneling UPV_2025-Español.pdf")
  const dossierEn = getPdfPath("Dossier Talpa Tunneling UPV_2025 - Inglés.pdf")

  const [hoveredBtn, setHoveredBtn] = useState<"es" | "en" | "join" | null>(null)

const isEsBlue = hoveredBtn === "es" || hoveredBtn === "join"
const isEnBlue = hoveredBtn === "en" || hoveredBtn === "join"
const isJoinWhite = hoveredBtn !== null // Se pone blanco cuando haces hover en cualquiera de los 3

  return (
    <PageBackground bottomFadeHeight="260px" topFadeHeight="1600px" className="pt-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="font-overpass text-4xl sm:text-5xl font-bold mb-6">{t("tunneler.title")}</h1>
          <p className="text-xl text-white/80 max-w-3xl mx-auto mb-8">
            {t("tunneler.description")}
          </p>
          
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          {/* Modelo 3D Interactivo */}
          <div className="space-y-6">
            <Card className="bg-[var(--surface-card-dark)] border-white/10">
              <CardHeader>
                <CardTitle className="font-overpass text-xl">
                  {t("tunneler.interactiveModel")}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <Tunneler3DModel className="w-full h-80 rounded-lg" />
                <p className="text-center text-white/70 mt-4 text-sm">
                  {t("tunneler.modelInstructions")}
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Especificaciones Técnicas */}
          <div className="space-y-6">
            <Card className="bg-[var(--surface-card-dark)] border-white/10">
              <CardHeader>
                <CardTitle className="font-overpass text-xl">{t("tunneler.specifications")}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-4">
                  {specs.map((spec, index) => (
                    <div key={index} className="flex items-center space-x-3 p-3 rounded-lg border border-white/10 bg-[var(--surface-card-elevated)]"> {/* bg-#00112F or bg-[#00081A] */}
                      <span className="text-2xl">{spec.icon}</span>
                      <div>
                        <div className="font-semibold text-white">{spec.value}</div>
                        <div className="text-white/70 text-sm">{spec.label}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="bg-[var(--surface-card-dark)] border-white/10">
              <CardHeader>
                <CardTitle className="font-overpass text-xl">{t("tunneler.features")}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-[var(--accent-blue-mid)] rounded-full mt-2"></div>
                  <div>
                    <h4 className="font-semibold">{t("tunneler.optimizedDiameter")}</h4>
                    <p className="text-white/70 text-sm">
                      {t("tunneler.optimizedDiameterDesc")}
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-[var(--accent-blue-mid)] rounded-full mt-2"></div>
                  <div>
                    <h4 className="font-semibold">{t("tunneler.electricPropulsion")}</h4>
                    <p className="text-white/70 text-sm">{t("tunneler.electricPropulsionDesc")}</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-[var(--accent-blue-mid)] rounded-full mt-2"></div>
                  <div>
                    <h4 className="font-semibold">{t("tunneler.automatedControl")}</h4>
                    <p className="text-white/70 text-sm">{t("tunneler.automatedControlDesc")}</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-[var(--accent-blue-mid)] rounded-full mt-2"></div>
                  <div>
                    <h4 className="font-semibold">{t("tunneler.robustStructure")}</h4>
                    <p className="text-white/70 text-sm">
                      {t("tunneler.robustStructureDesc")}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Tabs con información detallada */}
        <Tabs defaultValue="components" className="w-full">
          <TabsList className="grid w-full grid-cols-3 bg-white/10">
            <TabsTrigger value="components">{t("tunneler.components")}</TabsTrigger>
            <TabsTrigger value="process">{t("tunneler.process")}</TabsTrigger>
            <TabsTrigger value="innovation">{t("tunneler.innovation")}</TabsTrigger>
          </TabsList>

          <TabsContent value="components" className="mt-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {components.map((component, index) => (
                <Card
                  key={index}
                  className="bg-[var(--surface-card-navy)] border-white/10 hover:border-white/30 transition-all duration-300 flex flex-col"
                >
                  <CardContent className="p-6 flex-1 flex flex-col">
                    <h3 className="font-overpass font-semibold text-lg mb-3">{component.name}</h3>
                    <p className="text-white/80 text-sm mb-4">{component.description}</p>
                    <Badge variant="outline" className="text-xs rounded-sm border-2 text-sky-400 mt-auto self-start">
                      {component.subsystem}
                    </Badge>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="process" className="mt-8">
            <Card className="bg-[var(--surface-card-navy)] border-white/10">
              <CardContent className="p-8">
                <h3 className="font-overpass text-2xl font-bold mb-6">{t("tunneler.procesoExcavacion")}</h3>

                <div className="space-y-8">
                  <div className="flex items-start space-x-4">
                    <div className="w-8 h-8 bg-[var(--accent-blue-mid)] rounded-full flex items-center justify-center text-white font-bold">
                      1
                    </div>
                    <div>
                      <h4 className="font-semibold text-lg mb-2">{t("tunneler.preparacionTerreno")}</h4>
                      <p className="text-white/80">
                        {t("tunneler.preparacionTerrenoDesc")}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="w-8 h-8 bg-[var(--accent-blue-mid)] rounded-full flex items-center justify-center text-white font-bold">
                      2
                    </div>
                    <div>
                      <h4 className="font-semibold text-lg mb-2">{t("tunneler.posicionamientoArranque")}</h4>
                      <p className="text-white/80">
                        {t("tunneler.posicionamientoArranqueDesc")}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="w-8 h-8 bg-[var(--accent-blue-mid)] rounded-full flex items-center justify-center text-white font-bold">
                      3
                    </div>
                    <div>
                      <h4 className="font-semibold text-lg mb-2">{t("tunneler.corteExcavacion")}</h4>
                      <p className="text-white/80">
                        {t("tunneler.corteExcavacionDesc")}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="w-8 h-8 bg-[var(--accent-blue-mid)] rounded-full flex items-center justify-center text-white font-bold">
                      4
                    </div>
                    <div>
                      <h4 className="font-semibold text-lg mb-2">{t("tunneler.gestionMateriales")}</h4>
                      <p className="text-white/80">
                        {t("tunneler.gestionMaterialesDesc")}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="w-8 h-8 bg-[var(--accent-blue-mid)] rounded-full flex items-center justify-center text-white font-bold">
                      5
                    </div>
                    <div>
                      <h4 className="font-semibold text-lg mb-2">{t("tunneler.controlMonitorizacion")}</h4>
                      <p className="text-white/80">
                        {t("tunneler.controlMonitorizacionDesc")}
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="innovation" className="mt-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <Card className="bg-[var(--surface-card-navy)] border-white/10">
                <CardHeader>
                  <CardTitle className="font-overpass text-xl">{t("tunneler.innovacionesTecnologicas")}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div>
                    <h4 className="font-semibold text-lg mb-2 text-sky-400">{t("tunneler.navegacionAutonoma")}</h4>
                    <p className="text-white/80 text-sm">
                      {t("tunneler.navegacionAutonomaDesc")}
                    </p>
                  </div>

                  <div>
                    <h4 className="font-semibold text-lg mb-2 text-sky-400">{t("tunneler.disenoModular")}</h4>
                    <p className="text-white/80 text-sm">
                      {t("tunneler.disenoModularDesc")}
                    </p>
                  </div>

                  <div>
                    <h4 className="font-semibold text-lg mb-2 text-sky-400">{t("tunneler.controlRemotoAvanzado")}</h4>
                    <p className="text-white/80 text-sm">
                      {t("tunneler.controlRemotoAvanzadoDesc")}
                    </p>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-[var(--surface-card-navy)] border-white/10">
                <CardHeader>
                  <CardTitle className="font-overpass text-xl">{t("tunneler.ventajasCompetitivas")}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div>
                    <h4 className="font-semibold text-lg mb-2 text-green-400">{t("tunneler.eficienciaEnergetica")}</h4>
                    <p className="text-white/80 text-sm">
                      {t("tunneler.eficienciaEnergeticaDesc")}
                    </p>
                  </div>

                  <div>
                    <h4 className="font-semibold text-lg mb-2 text-green-400">{t("tunneler.evacuacionNeumatica")}</h4>
                    <p className="text-white/80 text-sm">
                      {t("tunneler.evacuacionNeumaticaDesc")}
                    </p>
                  </div>

                  <div>
                    <h4 className="font-semibold text-lg mb-2 text-green-400">{t("tunneler.compactoVersatil")}</h4>
                    <p className="text-white/80 text-sm">
                      {t("tunneler.compactoVersatilDesc")}
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>

        {/* CTA Section */}
         <div className="mt-32 mb-28 md:mb-36 text-center">
          <h2 className="font-overpass mb-4 text-2xl font-bold text-white md:text-3xl">
            {t("tunneler.wantToKnowMore")}
          </h2>
          <p className="mx-auto mb-8 max-w-5xl text-lg text-white/90">
            {t("tunneler.downloadDesc")}
          </p>

          <div className="flex flex-col items-center gap-4">
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto">
              {/* Dossier Español */}
              <a
                href={dossierEs}
                download="Dossier_Talpa_Tunneling_UPV_2025_Español.pdf"
                target="_blank"
                rel="noopener noreferrer"
                onMouseEnter={() => setHoveredBtn("es")}
                onMouseLeave={() => setHoveredBtn(null)}
                className={`group relative overflow-hidden inline-flex items-center justify-center gap-2 rounded-xl border px-8 py-3 text-sm font-bold transition-all duration-1000 w-full sm:w-auto ${
                  isEsBlue
                    ? "border-white !bg-[#000d2a] !text-white"
                    : "border-white/20 !bg-white !text-[#00338d]"
                }`}
              >
                <span className="relative z-10 inline-flex items-center gap-2">
                  <Download className="h-4 w-4 transition-transform duration-500 group-hover:scale-110" />
                  <span>Dossier Español</span>
                </span>
                <span
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full ${
                    isEsBlue ? "via-white/35" : "via-[#00338d]/35"
                  }`}
                />
              </a>

              {/* English Dossier */}
              <a
                href={dossierEn}
                download="Dossier_Talpa_Tunneling_UPV_2025_English.pdf"
                target="_blank"
                rel="noopener noreferrer"
                onMouseEnter={() => setHoveredBtn("en")}
                onMouseLeave={() => setHoveredBtn(null)}
                className={`group relative overflow-hidden inline-flex items-center justify-center gap-2 rounded-xl border px-8 py-3 text-sm font-bold transition-all duration-1000 w-full sm:w-auto ${
                  isEnBlue
                    ? "border-white !bg-[#000d2a] !text-white"
                    : "border-white/20 !bg-white !text-[#00338d]"
                }`}
              >
                <span className="relative z-10 inline-flex items-center gap-2">
                  <Download className="h-4 w-4 transition-transform duration-500 group-hover:scale-110" />
                  <span>English Dossier</span>
                </span>
                <span
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full ${
                    isEnBlue ? "via-white/35" : "via-[#00338d]/35"
                  }`}
                />
              </a>
            </div>

            {/* Únete al equipo */}
            <a
              href="https://forms.gle/EjWgqKfQYBbdy6t78"
              target="_blank"
              rel="noopener noreferrer"
              onMouseEnter={() => setHoveredBtn("join")}
              onMouseLeave={() => setHoveredBtn(null)}
              className={`group relative overflow-hidden inline-flex items-center justify-center rounded-xl border px-8 py-3 text-sm font-bold transition-all duration-1000 w-full sm:w-auto ${
                isJoinWhite
                  ? "border-[#000d2a] !bg-white !text-[#00338d]"
                  : "border-white/70 !bg-[#000d2a] !text-white"
              }`}
            >
              <span className="relative z-10">
                {t("tunneler.joinProject")}
              </span>
              <span
                aria-hidden="true"
                className={`pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full ${
                  isJoinWhite ? "via-[#00338d]/30" : "via-white/30"
                }`}
              />
            </a>
          </div>
        </div>
      </div>
      <Footer embedded/>
    </PageBackground>
  )
}
