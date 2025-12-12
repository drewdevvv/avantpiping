import type { Metadata } from 'next'
import './globals.css'
import { GoogleAnalytics } from '@/components/GoogleAnalytics'

export const metadata: Metadata = {
  metadataBase: new URL('https://avantpiping.com'),
  title: 'Avant Piping | Professional Plumbing Services',
  description: 'Premium plumbing services for residential and commercial properties. Licensed, insured, and trusted by homeowners and businesses.',
  keywords: 'plumbing, plumber, emergency plumbing, drain cleaning, pipe repair, water heater, leak detection, residential plumbing, commercial plumbing',
  openGraph: {
    title: 'Avant Piping | Professional Plumbing Services',
    description: 'Premium plumbing services for residential and commercial properties.',
    url: 'https://avantpiping.com',
    siteName: 'Avant Piping',
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Avant Piping | Professional Plumbing Services',
    description: 'Premium plumbing services for residential and commercial properties.',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        <GoogleAnalytics />
      </head>
      <body>{children}</body>
    </html>
  )
}
