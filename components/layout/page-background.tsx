import type React from "react"

/**
 * Contenedor envolvente que aplica el fondo global corporativo de Talpa Tunneling UPV versión alargada.
 *
 * Pasa que si la pagina es muy larga, el degradado bg-talpa de CSS global no se ve bien, por lo que se ha creado este componente para aplicar un degradado más largo y que se vea bien en toda la página.
 *
 * Estructura de degradado:
 * - Color base azul institucional (#00338d) en toda la zona central de la página.
 * - Degradado superior (900px): transición desde negro (#000000) hacia el azul base
 *   para fundirse limpiamente con la barra de navegación superior.
 * - Degradado inferior (900px): transición desde el azul base hacia negro (#000000)
 *   para integrar el pie de página (Footer) sin cortes bruscos.
 * 
 * Nota:
 * Al usar este componente se debe usar <Footer embedded/> para no duplicar los footers. (esto es una solucion a que el footer global usa el degradado bg-talpa normal)
 */

interface PageBackgroundProps {
  children: React.ReactNode
  className?: string
  /** Altura del degradado superior desde negro hasta el azul base (por defecto "900px") */
  topFadeHeight?: string
  /** Altura del degradado inferior hacia negro (por defecto "900px") */
  bottomFadeHeight?: string
}

export function PageBackground({
  children,
  className = "",
  topFadeHeight = "900px",
  bottomFadeHeight = "900px",
}: PageBackgroundProps) {
  const pageBackgroundStyle: React.CSSProperties = {
    backgroundColor: "#001b4d",
    backgroundImage: [
      `linear-gradient(to top, #000000 0%, #000d26 45%, rgba(0, 27, 77, 0) 100%)`,
      `linear-gradient(to bottom, #000000 0%, #00091c 35%, #001b4d 100%)`,
    ].join(", "),
    backgroundSize: `100% ${bottomFadeHeight}, 100% ${topFadeHeight}`,
    backgroundPosition: "bottom, top",
    backgroundRepeat: "no-repeat",
  }

  return (
    <div className={`min-h-screen ${className}`} style={pageBackgroundStyle}>
      {children}
    </div>
  )
}