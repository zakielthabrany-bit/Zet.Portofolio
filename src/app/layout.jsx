import '../../src/index.css';
import Providers from './providers';

export const metadata = {
  title: 'Zet Studio Portfolio',
  description: 'Portfolio of Zet Studio - Photography, Videography, Design & Software',
}

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;700&family=Inter:wght@400;500;600&family=Silkscreen:wght@400;700&display=swap" rel="stylesheet" />
      </head>
      <body>
        <Providers>
          {/* Noise Texture Overlay */}
          <div 
            className="fixed inset-0 pointer-events-none z-[9999] opacity-[0.04]" 
            style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E\")" }}
          ></div>
          {children}
        </Providers>
      </body>
    </html>
  )
}
