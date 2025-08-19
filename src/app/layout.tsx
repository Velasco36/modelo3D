import './globals.css'
import Script from 'next/script'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'GRND 3D',
  description: 'Product scroll animation with Three.js + GSAP',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body>
        {children}
        <Script
          type="module"
          src="https://cdn.jsdelivr.net/npm/ionicons/dist/ionicons/ionicons.esm.js"
          strategy="afterInteractive"
        />
        <Script
          noModule
          src="https://cdn.jsdelivr.net/npm/ionicons/dist/ionicons/ionicons.js"
          strategy="afterInteractive"
        />
      </body>
    </html>
  )
}
