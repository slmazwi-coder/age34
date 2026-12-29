import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import './globals.css'

const geist = Geist({ subsets: ['latin'], variable: '--font-geist' })
const geistMono = Geist_Mono({ subsets: ['latin'], variable: '--font-geist-mono' })

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? 'https://agethirty4.co.za'),
  title: 'Age Thirty4 Technologies | We connect what’s been left out',
  description: 'Age Thirty4 Technologies builds custom software, websites and useful digital systems for communities and organisations across South Africa.',
  openGraph: {
    title: 'Age Thirty4 Technologies',
    description: 'Custom software and useful digital systems for communities and organisations.',
    images: ['/age-thirty4-logo.jpg'],
    type: 'website',
  },
  icons: {
    icon: '/age-thirty4-logo.jpg',
    apple: '/age-thirty4-logo.jpg',
  },
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#242525',
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${geist.variable} ${geistMono.variable} bg-background`}>
      <body className="antialiased">{children}{process.env.NODE_ENV === 'production' && <Analytics />}</body>
    </html>
  )
}
