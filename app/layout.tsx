import type React from "react"
import type { Metadata } from "next"
import { Cormorant_Garamond, Dancing_Script } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
})

const dancing = Dancing_Script({
  subsets: ["latin"],
  variable: "--font-dancing",
})

export const metadata: Metadata = {
  title: "Para Ti 💕",
  description: "Una flor especial para alguien especial",
    generator: 'v0.app'
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es">
      <body className={`${cormorant.className} ${dancing.variable} antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
