import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import { ClerkProvider } from '@clerk/nextjs'
import './globals.css'
import { RadioPlayerProvider } from '../components/RadioPlayerContext'
import { RadioPlayer } from '../components/RadioPlayer'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Muoroto FM - Mugambo Wa Ma',
  description: 'National Radio Station based in Nairobi County, Kenya. Your source for News, Human Interest discussions, Spiritual nourishment, and Entertainment.',
  keywords: ['radio', 'kenya', 'muoroto', 'news', 'entertainment', 'spiritual'],
  authors: [{ name: 'Muoroto FM' }],
  creator: 'Muoroto FM',
  publisher: 'Muoroto FM',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL('https://muorotofm.co.ke'),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'Muoroto FM - Mugambo Wa Ma',
    description: 'National Radio Station based in Nairobi County, Kenya',
    url: 'https://muorotofm.co.ke',
    siteName: 'Muoroto FM',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Muoroto FM',
      },
    ],
    locale: 'en_KE',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Muoroto FM - Mugambo Wa Ma',
    description: 'National Radio Station based in Nairobi County, Kenya',
    images: ['/twitter-image.jpg'],
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <ClerkProvider>
      <html lang="en">
        <body className={inter.className}>
          <RadioPlayerProvider>
            {children}
            <RadioPlayer />
          </RadioPlayerProvider>
        </body>
      </html>
    </ClerkProvider>
  )
}