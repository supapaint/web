import type { Metadata } from 'next'
import './globals.css'
import './overrides.css'
import { Reveal } from '@/components/Reveal'
import { Testimonials } from '@/components/Testimonials'
import { IntroOverlay } from '@/components/IntroOverlay'

// Die Klasse auf <html> stammt aus dem Snapshot und setzt --font-suisse.
// Sie zeigt inzwischen auf Akzidenz-Grotesk Next; der Name ist ein
// CSS-Module-Hash aus dem urspruenglichen Build und bleibt daher stehen.
const FONT_VARIABLE_CLASS = 'suisse_19fa088d-module__23Bwnq__variable'

export const metadata: Metadata = {
  metadataBase: new URL('https://supapaint.com'),
  icons: {
    icon: '/icon.png',
    shortcut: '/favicon.ico',
    apple: '/apple-icon.png',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${FONT_VARIABLE_CLASS} h-full`}>
      <body className="min-h-screen flex flex-col font-sans antialiased">
        {children}
        <Reveal />
        <Testimonials />
        <IntroOverlay />
      </body>
    </html>
  )
}
