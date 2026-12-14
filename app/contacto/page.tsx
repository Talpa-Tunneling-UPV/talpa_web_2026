"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Mail, Phone, MapPin, Clock, Send, MessageCircle, Instagram, Linkedin, Music } from "lucide-react"
import { useTranslation } from "@/hooks/use-translation"
import { PageBackground } from "@/components/layout/page-background"
import { Footer } from "@/components/layout/footer"

export default function ContactoPage() {
  const { t } = useTranslation()
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
    reason: ""
  })

  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    // Simular envío del formulario
    await new Promise(resolve => setTimeout(resolve, 2000))
    
    setIsSubmitted(true)
    setIsSubmitting(false)
  }

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  if (isSubmitted) {
    return (
      <PageBackground>
        <div className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mx-auto text-center">
            <Card className="glass-card border-green-500/50">
              <CardContent className="p-8">
                <div className="w-16 h-16 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <MessageCircle className="w-8 h-8 text-green-500" />
                </div>
                <h2 className="font-overpass text-2xl font-bold mb-4">{t("contact.messageSent")}</h2>
                <p className="text-white/80 mb-6">
                  {t("contact.thankYouMessage")}
                </p>
                <div className="flex space-x-4 justify-center">
                  <Button onClick={() => setIsSubmitted(false)} className="btn-primary">
                    {t("contact.sendAnotherMessage")}
                  </Button>
                  <Button asChild variant="outline" className="btn-secondary">
                    <a href="/">{t("contact.backToHome")}</a>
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

  return (
    <PageBackground>
      <div className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-16">
            <h1 className="font-overpass text-4xl sm:text-5xl font-bold mb-6">{t("contact.title")}</h1>
            <p className="text-xl text-white/80 max-w-3xl mx-auto">
              {t("contact.subtitle")}
            </p>
          </div>
          <div className="max-w-6xl mx-auto space-y-10">
            {/* Contact Information */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
              <Card className="bg-gradient-to-b from-[#001b4d] via-[#000d2a] to-[var(--surface-card-navy)] border-sky-400/20 flex flex-col shadow-xl">
                <CardHeader>
                  <CardTitle className="font-overpass text-2xl text-white">
                    {t("contact.whereAreWeQuestion")}
                  </CardTitle>
                  <p className="text-white/60 text-base">{t("contact.visitCampus")}</p>
                </CardHeader>
                <CardContent className="flex-1 flex flex-col space-y-4">
                  {/* Email */}
                  <div className="flex items-start space-x-3">
                    <Mail className="h-5 w-5 text-sky-400 mt-0.5 shrink-0" />
                    <div>
                      <p className="font-semibold text-white">Email</p>
                      <a
                        href="mailto:talpatunnelingupv@gmail.com"
                        className="text-sky-400 hover:text-sky-300 text-base transition-colors break-all"
                      >
                        talpatunnelingupv@gmail.com
                      </a>
                    </div>
                  </div>

                  {/* Dirección única */}
                  <div className="flex items-start space-x-3">
                    <MapPin className="h-5 w-5 text-sky-400 mt-0.5 shrink-0" />
                    <div>
                      <p className="font-semibold text-white">{t("contact.building4Q")}</p>
                      <p className="text-white/80 text-base mt-0.5">
                        {t("contact.polytechnicUniversity")} · {t("contact.caminoVera")}, {t("contact.algiros")}
                      </p>
                    </div>
                  </div>

                  {/* Mapa estirado para igualar altura con la card de la derecha */}
                  <div className="bg-white/5 rounded-xl overflow-hidden flex-1 min-h-[240px] border border-white/10 mt-2">
                    <iframe
                      src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3081.4!2d-0.337435!3d39.481592!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xd604f1b3c2e4f8d%3A0x8b2b7b9b9b9b9b9b!2sUniversitat%20Polit%C3%A8cnica%20de%20Val%C3%A8ncia%2C%20Cam%C3%AD%20de%20Vera%2C%20s%2Fn%2C%20Algir%C3%B3s%2C%2046022%20Val%C3%A8ncia%2C%20Valencia!5e0!3m2!1ses!2ses!4v1703000000000!5m2!1ses!2ses"
                      width="100%"
                      height="100%"
                      style={{ border: 0 }}
                      allowFullScreen={false}
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                    />
                  </div>
                </CardContent>
              </Card>

            {/* Social Media */}
            <Card className="bg-gradient-to-b from-[#001b4d] via-[#0f0524] to-[#1E0524] border-purple-400/20 shadow-xl flex flex-col ">
              <CardHeader>
                <CardTitle className="font-overpass text-2xl">{t("contact.followUs")}</CardTitle>
                <p className="text-white/60 text-base">{t("contact.stayUpdated")}</p>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* LinkedIn */}
                <div 
                  className="group cursor-pointer bg-gradient-to-r from-blue-600/10 to-blue-500/10 hover:from-blue-600/20 hover:to-blue-500/20 border border-blue-500/20 hover:border-blue-500/40 rounded-lg p-4 transition-all duration-300"
                  onClick={() => window.open("https://linkedin.com/company/talpa-tunneling-upv", "_blank")}
                >
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-blue-600/20 rounded-full flex items-center justify-center group-hover:bg-blue-600/30 transition-colors">
                      <Linkedin className="h-5 w-5 text-blue-400" />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-semibold text-blue-400 group-hover:text-blue-300">LinkedIn</h4>
                      <p className="text-sm text-white/60">Talpa Tunneling UPV</p>
                      <p className="text-sm text-white/40">{t("contact.professionalUpdates")}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-white/40">124</p>
                      <p className="text-sm text-white/40">{t("contact.followers")}</p>
                    </div>
                  </div>
                </div>

                {/* Instagram */}
                <div 
                  className="group cursor-pointer bg-gradient-to-r from-pink-600/10 to-purple-500/10 hover:from-pink-600/20 hover:to-purple-500/20 border border-pink-500/20 hover:border-pink-500/40 rounded-lg p-4 transition-all duration-300"
                  onClick={() => window.open("https://instagram.com/talpatunnelingupv", "_blank")}
                >
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-gradient-to-br from-pink-500/20 to-purple-500/20 rounded-full flex items-center justify-center group-hover:from-pink-500/30 group-hover:to-purple-500/30 transition-all">
                      <Instagram className="h-5 w-5 text-pink-400" />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-semibold text-pink-400 group-hover:text-pink-300">Instagram</h4>
                      <p className="text-sm text-white/60">@talpatunnelingupv</p>
                      <p className="text-sm text-white/40">{t("contact.projectPhotosVideos")}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-white/40">295</p>
                      <p className="text-sm text-white/40">{t("contact.followers")}</p>
                    </div>
                  </div>
                </div>

                {/* TikTok */}
                <div 
                  className="group cursor-pointer bg-gradient-to-r from-black/20 to-pink-500/10 hover:from-black/30 hover:to-pink-500/20 border border-pink-500/20 hover:border-pink-500/40 rounded-lg p-4 transition-all duration-300"
                  onClick={() => window.open("https://tiktok.com/@talpatunnelingupv", "_blank")}
                >
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-gradient-to-br from-black/30 to-pink-500/20 rounded-full flex items-center justify-center group-hover:from-black/40 group-hover:to-pink-500/30 transition-all">
                      <Music className="h-5 w-5 text-pink-400" />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-semibold text-pink-400 group-hover:text-pink-300">TikTok</h4>
                      <p className="text-sm text-white/60">@talpatunnelingupv</p>
                      <p className="text-sm text-white/40">{t("contact.projectTeamVideos")}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-white/40">-</p>
                      <p className="text-sm text-white/40">{t("contact.followers")}</p>
                    </div>
                  </div>
                </div>

                {/* Call to Action */}
                <div className="pt-2 mt-4 border-t border-white/10">
                  <p className="text-sm text-white/60 text-center">
                    {t("contact.joinCommunityProgress")}
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
            {/* Contact Form */}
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
              <CardHeader>
                <CardTitle className="font-overpass text-2xl text-white">
                  {t("contact.getInTouch")}
                </CardTitle>
                <p className="text-white/60 text-base">
                  {t("contact.subtitle")}
                </p>
              </CardHeader>
              <CardContent>
                {isSubmitted ? (
                  <div className="py-10 text-center">
                    <div className="w-16 h-16 bg-emerald-500/20 border border-emerald-500/40 rounded-full flex items-center justify-center mx-auto mb-4">
                      <MessageCircle className="w-8 h-8 text-emerald-400" />
                    </div>
                    <h3 className="font-overpass text-2xl font-bold mb-3 text-white">
                      {t("contact.messageSent")}
                    </h3>
                    <p className="text-white/80 mb-6 max-w-md mx-auto">
                      {t("contact.thankYouMessage")}
                    </p>
                    <Button
                      onClick={() => {
                        setIsSubmitted(false)
                        setFormData({ name: "", email: "", phone: "", subject: "", message: "", reason: "" })
                      }}
                      className="rounded-xl border border-white/20 !bg-white !text-[#00338d] font-bold hover:border-white hover:!bg-[#000d2a] hover:!text-white transition-all duration-700"
                    >
                      {t("contact.sendAnotherMessage")}
                    </Button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="name" className="text-white/90">Nombre *</Label>
                        <Input
                          id="name"
                          required
                          value={formData.name}
                          onChange={(e) => handleInputChange("name", e.target.value)}
                          placeholder="Tu nombre"
                          className="bg-[#00081a]/80 border-white/15 text-white placeholder:text-white/40 focus:border-sky-400/80 focus:border-2 focus-visible:ring-0 focus-visible:ring-offset-0"
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="email" className="text-white/90">Email *</Label>
                        <Input
                          id="email"
                          type="email"
                          required
                          value={formData.email}
                          onChange={(e) => handleInputChange("email", e.target.value)}
                          placeholder="tu@email.com"
                          className="bg-[#00081a]/80 border-white/15 text-white placeholder:text-white/40 focus:border-sky-400 focus:border-2 focus-visible:ring-0 focus-visible:ring-offset-0"
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="phone" className="text-white/90">Teléfono</Label>
                        <Input
                          id="phone"
                          type="tel"
                          value={formData.phone}
                          onChange={(e) => handleInputChange("phone", e.target.value)}
                          placeholder="+34 600 000 000"
                          className="bg-[#00081a]/80 border-white/15 text-white placeholder:text-white/40 focus:border-sky-400/80 focus:border-2 focus-visible:ring-0 focus-visible:ring-offset-0"
                        />
                      </div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="reason" className="text-white/90">Motivo *</Label>
                        <Select
                          value={formData.reason}
                          onValueChange={(value) => handleInputChange("reason", value)}
                          required
                        >
                          <SelectTrigger id="reason" className="bg-[#00081a]/80 border-white/15 text-white focus:border-sky-400/80 focus:border-2 data-[state=open]:border-sky-400/80 data-[state=open]:border-2 focus:ring-0 focus:ring-offset-0 focus-visible:ring-0 focus-visible:ring-offset-0 outline-none">
                            <SelectValue placeholder="Selecciona un motivo" />
                          </SelectTrigger>
                          <SelectContent className="bg-[#000d2a] border-white/15 text-white">
                            <SelectItem value="sponsorship">Patrocinio / Colaboración</SelectItem>
                            <SelectItem value="join">Unirse al equipo</SelectItem>
                            <SelectItem value="press">Prensa y medios</SelectItem>
                            <SelectItem value="other">Consulta general</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="subject" className="text-white/90">Asunto *</Label>
                        <Input
                          id="subject"
                          required
                          value={formData.subject}
                          onChange={(e) => handleInputChange("subject", e.target.value)}
                          placeholder="¿Sobre qué quieres hablar?"
                          className="bg-[#00081a]/80 border-white/15 text-white placeholder:text-white/40 focus:border-sky-400/80 focus:border-2 focus-visible:ring-0 focus-visible:ring-offset-0"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="message" className="text-white/90">Mensaje *</Label>
                      <Textarea
                        id="message"
                        required
                        rows={5}
                        value={formData.message}
                        onChange={(e) => handleInputChange("message", e.target.value)}
                        placeholder="Cuéntanos los detalles de tu consulta..."
                        className="bg-[#00081a]/80 border-white/15 text-white placeholder:text-white/40 focus:border-sky-400/80 focus:border-2 resize-none focus-visible:ring-0 focus-visible:ring-offset-0"
                      />
                    </div>

                    <div className="flex justify-center pt-4">
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="group relative overflow-hidden inline-flex items-center justify-center gap-2 rounded-xl border border-white/20 !bg-white px-12 py-3.5 text-base font-bold !text-[#00338d] transition-all duration-1000 hover:border-white hover:!bg-[#000d2a] hover:!text-white disabled:opacity-60 w-full sm:w-auto"
                      >
                        <span className="relative z-10 inline-flex items-center gap-2.5">
                          <Send className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                          <span>{isSubmitting ? "Enviando..." : "Enviar mensaje"}</span>
                        </span>
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/35 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full"
                        />
                      </button>
                    </div>
                  </form>
                )}
              </CardContent>
            </Card>
        </div>
      </div>
    </div>
  <Footer embedded />
</PageBackground>
  )
} 