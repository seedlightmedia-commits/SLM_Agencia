import type { Metadata } from 'next'
import { Montserrat, Bebas_Neue } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import Script from 'next/script'
import './globals.css'

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: '--font-montserrat'
})

const bebasNeue = Bebas_Neue({
  weight: '400',
  subsets: ["latin"],
  variable: '--font-bebas'
})

export const metadata: Metadata = {
  title: 'Seed Light Media | Producción Audiovisual',
  description: 'Agencia de marketing audiovisual...',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es" className="dark">
      <body
        className={`${montserrat.variable} ${bebasNeue.variable} font-sans antialiased bg-background text-foreground`}
      >
        {children}

        <Analytics />

        <Script
          src="https://checkout.wompi.co/widget.js"
          strategy="afterInteractive"
        />
      </body>
    </html>
  )
}