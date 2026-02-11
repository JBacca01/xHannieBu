import React from "react"
import type { Metadata, Viewport } from "next"

export const metadata: Metadata = {
  title: "xHannieBu!",
  description: "Fan page dedicada a Kim Taehyung (@thv) de BTS. Borahae!",
  icons: {
    icon: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 128 128'><text x='50%' y='50%' text-anchor='middle' dominant-baseline='central' font-size='100'>🎀</text></svg>"
  }
}

export const viewport: Viewport = {
  themeColor: "#1a1025",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es">
      <head>
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.3.0/css/all.min.css"
          crossOrigin="anonymous"
          referrerPolicy="no-referrer"
        />

        {/* Favicon EMOJI 🎀 mejorado */}
        <link
          rel="icon"
          href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 128 128'><text x='50%' y='50%' text-anchor='middle' dominant-baseline='central' font-size='100'>🎀</text></svg>"
        />
      </head>
      <body>{children}</body>
    </html>
  )
}
