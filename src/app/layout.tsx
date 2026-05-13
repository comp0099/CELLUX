import type { Metadata } from 'next'
import './globals.css'
import { Providers } from './providers'

export const metadata: Metadata = {
  title: {
    default: 'RentTech - Premium Device Rental',
    template: '%s | RentTech',
  },
  description: 'Rent iPhones, MacBooks, iPads and more. Pay only for the time you need.',
  keywords: ['rental', 'iPhone', 'MacBook', 'iPad', 'device rental', 'Japan'],
  authors: [{ name: 'RentTech Inc.' }],
  openGraph: {
    type: 'website',
    locale: 'ja_JP',
    url: 'https://renttech.jp',
    siteName: 'RentTech',
    title: 'RentTech - Premium Device Rental',
    description: 'Rent iPhones, MacBooks, iPads and more. Pay only for the time you need.',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'RentTech',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'RentTech - Premium Device Rental',
    description: 'Rent iPhones, MacBooks, iPads and more.',
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ja" suppressHydrationWarning>
      <head>
        <link rel="icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="min-h-screen bg-background antialiased">
        <Providers>{children}</Providers>
      </body>
    </html>
  )
}