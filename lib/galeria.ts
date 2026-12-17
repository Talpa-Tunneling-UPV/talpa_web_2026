// MARKETING: este es el único archivo que hay que editar para añadir material.\\
// Fotos: en public/galeria/. Los álbumes salen en el orden de esta lista. \\ 

export type Elemento =
  | { tipo: "foto"; src: string; alt: string }
  // id = lo que va después de "v=" en la URL de YouTube \\
  | { tipo: "youtube"; id: string; titulo: string }
  // url = el "src" que da la opción "Insertar publicación" de LinkedIn o Instagram \\
  | { tipo: "red"; red: "LinkedIn" | "Instagram"; url: string; titulo: string }

export interface Album {
  id: string
  titulo: { es: string; en: string }
  fecha?: string 
  elementos: Elemento[]
}

export const albumes: Album[] = [
  // Ejemplo
  // {
  //   id: "caixa-la-vall",
  //   titulo: { es: "Premio Caixa La Vall", en: "Caixa La Vall award" },
  //   elementos: [
  //     { tipo: "foto", src: "/galeria/caixa-la-vall/entrega.webp", alt: "El equipo recoge el premio" },
  //     { tipo: "youtube", id: "ID_DEL_VIDEO", titulo: "Entrega del premio" },
  //     { tipo: "red", red: "Instagram", url: "https://www.instagram.com/p/CODIGO/embed", titulo: "Publicación del premio" },
  //   ],
  // },
]
