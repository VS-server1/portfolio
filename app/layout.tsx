import React from "react"
import type { Metadata, Viewport } from 'next'
import { Instrument_Sans, Instrument_Serif } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { SiteHeader } from '@/components/portfolio/site-header'
import { SiteFooter } from '@/components/portfolio/site-footer'
import './globals.css'

const instrumentSans = Instrument_Sans({
  subsets: ["latin", "latin-ext"],
  variable: '--font-instrument'
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin", "latin-ext"],
  weight: "400",
  variable: '--font-instrument-serif'
});

export const metadata: Metadata = {
  title: 'Кривошеин Кирилл Иванович — портфолио',
  description: 'Личное портфолио Кривошеина Кирилла Ивановича. Проекты, идеи и контакты.',
  generator: 'v0.app',
}

export const viewport: Viewport = {
  themeColor: '#f5f7fb',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="ru" className="bg-background">
      <body className={`${instrumentSans.variable} ${instrumentSerif.variable} flex min-h-screen flex-col font-sans antialiased`}>
        <SiteHeader />
        {children}
        <SiteFooter />
        <Analytics />
      </body>
    </html>
  )
}
