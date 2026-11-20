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

const pageBackgroundStyle: React.CSSProperties = {
  backgroundColor: "#00338d",
  backgroundImage: [
    "linear-gradient(to top, #000000 0%, #001a4d 45%, rgba(0, 51, 141, 0) 100%)",
    "linear-gradient(to bottom, #000000 0%, #00102e 35%, #00338d 100%)",
  ].join(", "),
  backgroundSize: "100% 900px, 100% 900px",
  backgroundPosition: "bottom, top",
  backgroundRepeat: "no-repeat",
}

interface PageBackgroundProps {
  children: React.ReactNode
  className?: string
}

export function PageBackground({ children, className = "" }: PageBackgroundProps) {
  return (
    <div className={`min-h-screen ${className}`} style={pageBackgroundStyle}>
      {children}
    </div>
  )
}