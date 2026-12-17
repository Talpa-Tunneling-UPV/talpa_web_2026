"use client"

import Link from "next/link"
import Image from "next/image"
import { Instagram, Linkedin, Mail } from "lucide-react"
import { useTranslation } from "@/hooks/use-translation"
import { usePathname } from "next/navigation"

const EMBEDDED_ROUTES = [
  "/patrocinadores",
  "/tuneladora",
  "/prensa",
  "/galeria",
  "/faq",
  "/contacto",
  "/cookies",
  "/terminos",
  "/privacidad"
]

export function Footer({ embedded = false }: { embedded?: boolean }) {
  const { t } = useTranslation()
  /**
     * En las rutas que usan el componente <PageBackground> propio (ejemplo /equipo),
     * el Footer se renderiza incrustado dentro de esa página (<Footer embedded />)
     * para que el degradado inferior del fondo lo cubra sin cortes de color.
     *
     * Si el layout global intenta pintar este Footer en esas rutas (embedded = false),
     * devolvemos null para evitar que aparezca duplicado. En el resto de páginas
     * que no usan <PageBackground>, esta condición se ignora y se muestra normal.
     */
   const pathname = usePathname()

   const path = pathname && pathname.length > 1 ? pathname.replace(/\/$/, "") : pathname
  if (!embedded && path && EMBEDDED_ROUTES.includes(path)) {
    return null
  }

  const mainLinks = [
    { href: "/equipo", label: t("navigation.team") },
    { href: "/tuneladora", label: t("navigation.tunneler") },
    { href: "/prensa", label: t("navigation.press") },
    { href: "/galeria", label: t("navigation.gallery") },
  ]

  const legalLinks = [
    { href: "/privacidad", label: t("footer.privacy") },
    { href: "/terminos", label: t("footer.terms") },
    { href: "/cookies", label: t("footer.cookies") },
  ]

  const linkClass = "text-sm text-white/80 transition-colors hover:text-white"

  return (
    <footer>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-2">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-[1fr_auto_auto] md:gap-x-24">
          {/* Marca */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <Image src="/logo_blanco.svg" alt="" width={24} height={24} className="h-6 w-6" />
              <span className="font-bold text-white">Talpa Tunneling UPV</span>
            </div>
            <p className="text-sm text-white/80">
              Edificio 4Q · Camino de Vera s/n · 46022 Valencia
            </p>
            <p className="text-sm text-white/80">
              ETS de Ingeniería de Caminos, Canales y Puertos · 
            </p>
            <a
              href="mailto:talpatunnelingupv@gmail.com"
              className="text-sm text-white/80 transition-colors hover:text-white"
            >
              talpatunnelingupv@gmail.com
            </a>
            <div className="flex gap-4 mt-5">
              <a
                href="https://www.instagram.com/talpatunnelingupv/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="text-white/80 transition-colors hover:text-white"
              >
                <Instagram className="h-5 w-5" />
              </a>
              <a
                href="https://www.linkedin.com/company/talpa-tunneling-upv"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="text-white/80 transition-colors hover:text-white"
              >
                <Linkedin className="h-5 w-5" />
              </a>
              <a
                href="mailto:talpatunnelingupv@gmail.com"
                aria-label="Email"
                className="text-white/80 transition-colors hover:text-white"
              >
                <Mail className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Navegación */}
          <nav aria-label="Enlaces del sitio">
            <ul className="space-y-2">
              {mainLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className={linkClass}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Legal */}
          <nav aria-label="Información legal">
            <ul className="space-y-2">
              {legalLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className={linkClass}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
            <div className="container mx-auto mt-8 border-t pt-5 pb-5 flex flex-col md:flex-row justify-between items-center"
  style={{ borderColor: "rgba(255, 255, 255, 0.2)" }}>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-sm text-white/60 text-center">
            © {new Date().getFullYear()} Talpa Tunneling UPV. Todos los derechos reservados.
          </p>
        </div>
      </div>
    </footer>
  )
}