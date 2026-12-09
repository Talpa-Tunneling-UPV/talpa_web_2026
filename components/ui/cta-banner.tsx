import Link from "next/link"

interface CtaBannerProps {
  title: string
  description: string
  buttonLabel: string
  href: string
  /** Abre el enlace en una pestaña nueva (formularios externos) */
  external?: boolean
  /** Ruta opcional de la imagen de patrón del logo (p. ej. "/patron-talpa.svg") */
  pattern?: string
}

export function CtaBanner({ title, description, buttonLabel, href, external, pattern }: CtaBannerProps) {
  return (
    <div className="mx-auto max-w-[1400px] px-4 sm:px-6">
      <div
        className="rounded-3xl bg-[#00388c] px-6 py-14 text-center"
        style={pattern ? { backgroundImage: `url(${pattern})`, backgroundSize: "cover" } : undefined}
      >
        <h2 className="font-overpass text-2xl md:text-3xl font-bold text-white mb-4">{title}</h2>
        <p className="mx-auto max-w-2xl text-white/90 mb-8">{description}</p>
        <Link
          href={href}
          {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
          className="inline-flex items-center justify-center rounded-xl bg-white px-8 py-3 text-sm font-bold text-[#00338D] transition-colors hover:bg-gray-100"
        >
          {buttonLabel}
        </Link>
      </div>
    </div>
  )
}