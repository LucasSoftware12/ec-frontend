import './globals.css'
import type { Metadata } from 'next'
import { Inter, Outfit } from 'next/font/google'
import { Toaster } from '@/components/ui/toaster'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })
const outfit = Outfit({ subsets: ['latin'], variable: '--font-outfit' })

export const metadata: Metadata = {
  title: 'Store - Tu tienda online de confianza',
  description: 'Descubre productos de calidad con los mejores precios y envío gratis. Tu tienda online de confianza.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body className={`${inter.variable} ${outfit.variable} font-sans`}>
        {children}
        <Toaster />
      </body>
    </html>
  )
}
