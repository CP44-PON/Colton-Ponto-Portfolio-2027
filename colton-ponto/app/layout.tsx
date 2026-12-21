import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Colton Ponto · Art Direction',
  description: 'You made something great. I make sure it looks it.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Jacquard+24&family=Silkscreen:wght@400;700&family=VT323&family=Inter:wght@400;700&family=Playfair+Display:ital,wght@0,400;1,700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  )
}
