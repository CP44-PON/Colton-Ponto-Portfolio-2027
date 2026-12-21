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
          href="https://fonts.googleapis.com/css2?family=Jacquard+24&family=Silkscreen:wght@400;700&family=VT323&family=Inter:wght@400;700&family=Playfair+Display:wght@400;700&family=Coral+Pixels&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true" focusable="false">
          <filter id="ink" colorInterpolationFilters="sRGB">
            <feColorMatrix type="matrix" values="0 0 0 0 0.047 0 0 0 0 0.047 0 0 0 0 0.047 0 0 0 1 0" />
            <feComponentTransfer>
              <feFuncA type="discrete" tableValues="0 0 1 1" />
            </feComponentTransfer>
          </filter>
        </svg>
        {children}
      </body>
    </html>
  )
}
