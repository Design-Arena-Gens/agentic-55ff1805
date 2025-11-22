import type { Metadata } from 'next'
import '../styles/globals.css'
import { Outfit } from 'next/font/google'

const outfit = Outfit({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'D?j? CRM ? Gestiona tu academia de artes marciales',
  description: 'Control total de mensualidades, torneos, ex?menes, pagos extra, alumnos y m?s. Hecho para sensei y due?os de d?j?.',
  metadataBase: new URL('https://agentic-55ff1805.vercel.app'),
  openGraph: {
    title: 'D?j? CRM ? Gestiona tu academia',
    description: 'El CRM definitivo para artes marciales',
    url: 'https://agentic-55ff1805.vercel.app',
    siteName: 'D?j? CRM',
    images: [
      { url: '/og.png', width: 1200, height: 630, alt: 'D?j? CRM' }
    ],
    locale: 'es_MX',
    type: 'website'
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" suppressHydrationWarning>
      <body className={outfit.className}>{children}</body>
    </html>
  )
}
