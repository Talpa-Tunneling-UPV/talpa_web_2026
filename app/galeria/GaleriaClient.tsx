"use client"

import { useState } from "react"
import { Play } from "lucide-react"
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog"
import { useTranslation } from "@/hooks/use-translation"
import { albumes, type Elemento } from "@/lib/galeria"
import { PageBackground } from "@/components/layout/page-background"
import { Footer } from "@/components/layout/footer"

type Foto = Extract<Elemento, { tipo: "foto" }>

function Incrustado({ item, en }: { item: Exclude<Elemento, Foto>; en: boolean }) {
  const [activo, setActivo] = useState(false)
  const esVideo = item.tipo === "youtube"
  const red = item.tipo === "youtube" ? "YouTube" : item.red
  const src =
    item.tipo === "youtube"
      ? `https://www.youtube-nocookie.com/embed/${item.id}?autoplay=1`
      : item.url
  const forma = esVideo ? "aspect-video" : "h-[560px]"

  if (activo) {
    return (
      <iframe
        src={src}
        title={item.titulo}
        className={`w-full rounded-xl border-0 ${forma}`}
        allow="autoplay; encrypted-media; picture-in-picture"
        allowFullScreen
      />
    )
  }

  return (
    <button
      type="button"
      onClick={() => setActivo(true)}
      className={`glass-card flex w-full flex-col items-center justify-center gap-3 p-6 text-center ${forma}`}
    >
      <Play className="h-10 w-10" />
      <span className="font-semibold">{item.titulo}</span>
      <span className="text-sm text-white/70">
        {en ? `Load from ${red} (it may set cookies)` : `Cargar desde ${red} (puede usar cookies)`}
      </span>
    </button>
  )
}

export default function GaleriaClient() {
  const { currentLanguage } = useTranslation()
  const en = currentLanguage?.startsWith("en") ?? false
  const [foto, setFoto] = useState<Foto | null>(null)

  return (
    <PageBackground>
      <div className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <header className="text-center mb-16">
            <h1 className="font-overpass text-4xl sm:text-5xl font-bold mb-6">
              {en ? "Gallery" : "Galería"}
            </h1>
            <p className="text-xl text-white/80 max-w-3xl mx-auto">
              {en ? "Photos and videos from the places we have been." : "Fotos y vídeos de los sitios donde hemos estado."}
            </p>
          </header>

          {albumes.length === 0 && (
            <p className="text-center text-white/70">
              {en ? "Photos and videos coming soon." : "Muy pronto publicaremos fotos y vídeos."}
            </p>
          )}

          {albumes.map((album) => (
            <section key={album.id} id={album.id} className="mb-16">
              <h2 className="font-overpass text-2xl font-bold">{en ? album.titulo.en : album.titulo.es}</h2>
              {album.fecha && <p className="text-white/60">{album.fecha}</p>}
              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 items-start">
                {album.elementos.map((item, i) =>
                  item.tipo === "foto" ? (
                    <button
                      key={i}
                      type="button"
                      onClick={() => setFoto(item)}
                      className="overflow-hidden rounded-xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
                    >
                      <img
                        src={item.src}
                        alt={item.alt}
                        loading="lazy"
                        decoding="async"
                        className="aspect-[4/3] w-full object-cover"
                      />
                    </button>
                  ) : (
                    <Incrustado key={i} item={item} en={en} />
                  )
                )}
              </div>
            </section>
          ))}
        </div>

        <Dialog open={foto !== null} onOpenChange={(abierto) => !abierto && setFoto(null)}>
          <DialogContent className="max-w-5xl bg-black p-4 pt-12" aria-describedby={undefined}>
            <DialogTitle className="text-sm font-normal">{foto?.alt}</DialogTitle>
            {foto && <img src={foto.src} alt={foto.alt} className="max-h-[75vh] w-full object-contain" />}
          </DialogContent>
        </Dialog>
      </div>
      <Footer embedded />
    </PageBackground>
  )
}
