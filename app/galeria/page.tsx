import type { Metadata } from "next"
import GaleriaClient from "./GaleriaClient"

export const metadata: Metadata = {
  title: "Galería",
  description: "Fotos y vídeos de los sitios donde ha estado Talpa Tunneling UPV.",
}

export default function GaleriaPage() {
  return <GaleriaClient />
}
