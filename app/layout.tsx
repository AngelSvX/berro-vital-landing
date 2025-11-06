import type React from "react"
import type { Metadata } from "next"
import { Abel, Adamina } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const _geist = Abel({ subsets: ["latin"], weight: "400" })
const _geistMono = Adamina({ subsets: ["latin"], weight: "400" })

export const metadata: Metadata = {
  title: "Berro Vital - Leche de Almendras con Berro",
  description:
    "Berro Vital combate la anemia en niños de 0-9 años. Leche de almendras enriquecida con berro, nutrición natural para zonas rurales del Perú.",
  generator: "v0.app",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es">
      <body className={`font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
