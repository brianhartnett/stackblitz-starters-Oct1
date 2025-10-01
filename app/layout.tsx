import React from 'react'
import './globals.css'
import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import Header from '@/components/header'
import Footer from '@/components/footer'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
})

export const metadata: Metadata = {
  title: 'SLM Circulators - RF Components Manufacturing',
  description: 'Leading manufacturer of RF components and circulators',
  icons: {
    icon: [
      {
        url: 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect width="100" height="100" fill="%231D4ED8"/><text y="50%" x="50%" text-anchor="middle" dominant-baseline="middle" font-family="Arial" font-weight="bold" font-size="45" fill="white">SLM</text></svg>',
        type: 'image/svg+xml',
      }
    ]
  },
  openGraph: {
    title: 'SLM Circulators - RF Components Manufacturing',
    description: 'Leading manufacturer of RF components and circulators',
    images: [
      {
        url: '/15mm_circulator.jpg',
        width: 1200,
        height: 630,
        alt: 'SLM Circulators RF Components'
      }
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'SLM Circulators - RF Components Manufacturing',
    description: 'Leading manufacturer of RF components and circulators',
    images: ['/15mm_circulator.jpg'],
  }
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={`${inter.variable} font-sans`}>
        <div className="flex flex-col min-h-screen">
          <Header />
          <main className="flex-grow">
            {children}
          </main>
          <Footer />
        </div>
      </body>
    </html>
  )
}