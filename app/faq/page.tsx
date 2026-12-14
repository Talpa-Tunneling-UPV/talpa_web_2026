"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { MessageCircle, Users, Wrench, Trophy, GraduationCap, Mail } from "lucide-react"
import { useTranslation } from "@/hooks/use-translation"
import { PageBackground } from "@/components/layout/page-background"
import { Footer } from "@/components/layout/footer"

{/* Todo: Dependiendo de que direccion tomar con los iconos de las categorias, haria dos cosas. 
    O con iconos nuevos, sin colores, se queda el state-open en azul
    O con iconos nuevos coloridos, o con estos mismos, matchear el color de state-open y hover con el color de los iconos */}

interface FAQ {
  id: string
  question: string
  answer: string
  category: string
}

export default function FAQPage() {
  const { t } = useTranslation()
  
  const faqs: FAQ[] = [
    // Sobre el Proyecto
    {
      id: "1",
      question: t("faq.question1"),
      answer: t("faq.answer1"),
      category: "proyecto"
    },
    {
      id: "2",
      question: t("faq.question2"),
      answer: t("faq.answer2"),
      category: "proyecto"
    },
    {
      id: "3",
      question: t("faq.question3"),
      answer: t("faq.answer3"),
      category: "proyecto"
    },
    {
      id: "4",
      question: t("faq.question4"),
      answer: t("faq.answer4"),
      category: "proyecto"
    },

    // Únete al Equipo
    {
      id: "5",
      question: t("faq.question5"),
      answer: t("faq.answer5"),
      category: "equipo"
    },
    {
      id: "6",
      question: t("faq.question6"),
      answer: t("faq.answer6"),
      category: "equipo"
    },
    {
      id: "7",
      question: t("faq.question7"),
      answer: t("faq.answer7"),
      category: "equipo"
    },
    {
      id: "8",
      question: t("faq.question8"),
      answer: t("faq.answer8"),
      category: "equipo"
    },
    {
      id: "9",
      question: t("faq.question9"),
      answer: t("faq.answer9"),
      category: "equipo"
    },

    // Tecnología
    {
      id: "10",
      question: t("faq.question10"),
      answer: t("faq.answer10"),
      category: "tecnologia"
    },
    {
      id: "11",
      question: t("faq.question11"),
      answer: t("faq.answer11"),
      category: "tecnologia"
    },
    {
      id: "12",
      question: t("faq.question12"),
      answer: t("faq.answer12"),
      category: "tecnologia"
    },

    // Competición
    {
      id: "13",
      question: t("faq.question13"),
      answer: t("faq.answer13"),
      category: "competicion"
    },
    {
      id: "14",
      question: t("faq.question14"),
      answer: t("faq.answer14"),
      category: "competicion"
    },
    {
      id: "15",
      question: t("faq.question15"),
      answer: t("faq.answer15"),
      category: "competicion"
    },

    // Académico
    {
      id: "16",
      question: t("faq.question16"),
      answer: t("faq.answer16"),
      category: "academico"
    },
    {
      id: "17",
      question: t("faq.question17"),
      answer: t("faq.answer17"),
      category: "academico"
    },
    {
      id: "18",
      question: t("faq.question18"),
      answer: t("faq.answer18"),
      category: "academico"
    }
  ]

  const categories = [
    { id: "proyecto", name: t("faq.categoryProject"), icon: MessageCircle, color: "bg-blue-500/20 text-blue-400" },
    { id: "equipo", name: t("faq.categoryTeam"), icon: Users, color: "bg-green-500/20 text-green-400" },
    { id: "tecnologia", name: t("faq.categoryTechnology"), icon: Wrench, color: "bg-purple-500/20 text-purple-400" },
    { id: "competicion", name: t("faq.categoryCompetition"), icon: Trophy, color: "bg-yellow-500/20 text-yellow-400" },
    { id: "academico", name: t("faq.categoryAcademic"), icon: GraduationCap, color: "bg-red-500/20 text-red-400" }
  ]
  
  return (
    <PageBackground>
      <div className="py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="font-overpass text-4xl sm:text-5xl font-bold mb-6">{t("faq.title")}</h1>
          <p className="text-xl text-white/80 max-w-3xl mx-auto">
            {t("faq.subtitle")}
          </p>
        </div>

        {/* FAQ by Categories */}
        <div className="max-w-4xl mx-auto space-y-12">
          {categories.map((category) => {
            const categoryFAQs = faqs.filter(faq => faq.category === category.id)
            const Icon = category.icon
            
            return (
              <div key={category.id} className="space-y-6 mb-8">
                <div className="flex items-center space-x-3 mb-6">
                  <div className={`p-3 rounded-lg ${category.color}`}>
                    <Icon className="h-6 w-6" />
                  </div>
                  <h2 className="font-overpass text-2xl font-bold">{category.name}</h2>
                </div>
                
                <Card className="glass-card border-sky-400/40 bg-[var(--surface-card-navy)] shadow-2xl">
                  <CardContent className="p-6">
                    <Accordion type="single" collapsible className="w-full">
                      {categoryFAQs.map((faq) => (
                        <AccordionItem key={faq.id} value={faq.id} className="border-white/10">
                          <AccordionTrigger className="text-left font-overpass font-semibold text-white hover:text-sky-400 text-md md:text-base transition-colors data-[state=open]:text-sky-400">
                            {faq.question}
                          </AccordionTrigger>
                          <AccordionContent className="text-white leading-relaxed text-sm md:text-base">
                            {faq.answer}
                          </AccordionContent>
                        </AccordionItem>
                      ))}
                    </Accordion>
                  </CardContent>
                </Card>
              </div>
            )
          })}
        </div>

          {/* Contact Section */}
          <div className="text-center mt-28 mb-28 md:mb-16">
            <div className="relative max-w-2xl mx-auto">
              <Card className="relative overflow-hidden rounded-2xl border-2 border-sky-400/40 bg-[var(--surface-card-navy)] shadow-2xl">
                <div
                  aria-hidden="true"
                  className="pointer-events-none relative h-16 w-full overflow-hidden"
                >
                  <div
                    className="absolute inset-0 bg-gradient-to-b from-[#001b4d]/90 to-[#00081a]"
                    style={{ clipPath: "polygon(0 0, 50% 100%, 100% 0)" }}
                  />
                  <svg
                    viewBox="0 0 100 100"
                    preserveAspectRatio="none"
                    className="absolute inset-0 h-full w-full"
                  >
                    <polyline
                      points="0,0 50,98 100,0"
                      fill="none"
                      stroke="rgba(56, 189, 248, 0.35)"
                      strokeWidth="1.5"
                      vectorEffect="non-scaling-stroke"
                    />
                  </svg>
                </div>
                <CardContent className="px-8 pb-10 pt-4">
                  <div className="flex items-center justify-center gap-3 mb-4">
                    <h2 className="font-overpass text-2xl font-bold text-white">
                      {t("faq.notFoundAnswer")}
                    </h2>
                  </div>

                  <p className="text-white/80 mb-8 max-w-xl mx-auto">
                    {t("faq.notFoundAnswerDesc")}
                  </p>

                  <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <a
                      href="mailto:talpatunnelingupv@gmail.com"
                      className="group relative overflow-hidden inline-flex items-center justify-center gap-2 rounded-xl border border-white/70 !bg-[#000d2a] px-8 py-3 text-sm font-bold !text-white transition-all duration-1000 hover:border-[#000d2a] hover:!bg-white hover:!text-[#00338d] w-full sm:w-auto"
                    >
                      <span className="relative z-10 inline-flex items-center gap-2">
                        <Mail className="h-4 w-4 transition-transform duration-500 group-hover:scale-110" />
                        <span>{t("faq.contactUs")}</span>
                      </span>
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-[#00338d]/30 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full"
                      />
                    </a>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
      <Footer embedded />
    </PageBackground>
  )
} 