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
              <Card className="glass-card border-white/10 flex flex-col shadow-xl">
                <CardHeader>
                  <CardTitle className="font-overpass text-xl text-white">
                    {t("contact.whereAreWeQuestion")}
                  </CardTitle>
                  <p className="text-white/60 text-sm">{t("contact.visitCampus")}</p>
                </CardHeader>
                <CardContent className="flex-1 flex flex-col space-y-4">
                  {/* Email */}
                  <div className="flex items-start space-x-3">
                    <Mail className="h-5 w-5 text-sky-400 mt-0.5 shrink-0" />
                    <div>
                      <p className="font-semibold text-white">Email</p>
                      <a
                        href="mailto:talpatunnelingupv@gmail.com"
                        className="text-sky-400 hover:text-sky-300 text-sm transition-colors"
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
                      <p className="text-white/80 text-sm mt-0.5">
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
                <CardTitle className="font-overpass text-xl">{t("contact.followUs")}</CardTitle>
                <p className="text-white/60 text-sm">{t("contact.stayUpdated")}</p>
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
                      <p className="text-xs text-white/60">Talpa Tunneling UPV</p>
                      <p className="text-xs text-white/40">{t("contact.professionalUpdates")}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-xs text-white/40">124</p>
                      <p className="text-xs text-white/40">{t("contact.followers")}</p>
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
                      <p className="text-xs text-white/60">@talpatunnelingupv</p>
                      <p className="text-xs text-white/40">{t("contact.projectPhotosVideos")}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-xs text-white/40">295</p>
                      <p className="text-xs text-white/40">{t("contact.followers")}</p>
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
                      <p className="text-xs text-white/60">@talpatunnelingupv</p>
                      <p className="text-xs text-white/40">{t("contact.projectTeamVideos")}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-xs text-white/40">-</p>
                      <p className="text-xs text-white/40">{t("contact.followers")}</p>
                    </div>
                  </div>
                </div>

                {/* Call to Action */}
                <div className="pt-2 mt-4 border-t border-white/10">
                  <p className="text-xs text-white/60 text-center">
                    {t("contact.joinCommunityProgress")}
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Additional Information */}
          <div className="space-y-6">
            {/* Location Info */}
            <Card className="glass-card border-white/10">
              <CardHeader>
                <CardTitle className="font-overpass text-xl">{t("contact.whereAreWeQuestion")}</CardTitle>
                <p className="text-white/60 text-sm">{t("contact.visitCampus")}</p>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Address Info */}
                <div className="flex items-start space-x-3">
                  <MapPin className="h-5 w-5 text-[#00338d] mt-0.5" />
                  <div>
                    <p className="font-semibold text-white">{t("contact.building4Q")}</p>
                    <div className="text-white/80 text-sm space-y-1 mt-1">
                      <p>{t("contact.polytechnicUniversity")}</p>
                      <p>{t("contact.caminoVera")}</p>
                      <p>{t("contact.algiros")}</p>
                    </div>
                  </div>
                </div>
                
                {/* Map */}
                <div className="bg-white/5 rounded-lg overflow-hidden h-[300px] lg:h-[520px] mt-8">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3081.4!2d-0.337435!3d39.481592!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xd604f1b3c2e4f8d%3A0x8b2b7b9b9b9b9b9b!2sUniversitat%20Polit%C3%A8cnica%20de%20Val%C3%A8ncia%2C%20Cam%C3%AD%20de%20Vera%2C%20s%2Fn%2C%20Algir%C3%B3s%2C%2046022%20Val%C3%A8ncia%2C%20Valencia!5e0!3m2!1ses!2ses!4v1703000000000!5m2!1ses!2ses"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen={false}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="rounded-lg"
                  ></iframe>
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