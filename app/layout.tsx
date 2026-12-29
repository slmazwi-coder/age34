import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import './globals.css'

const geist = Geist({ subsets: ['latin'], variable: '--font-geist' })
const geistMono = Geist_Mono({ subsets: ['latin'], variable: '--font-geist-mono' })

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? 'https://www.agethirty4.co.za'),
  title: 'Age Thirty4 Technologies | We connect what’s been left out',
  description: 'Custom software, websites and practical digital systems for schools, businesses and communities across South Africa.',
  keywords: ['Age Thirty4 Technologies', 'custom software South Africa', 'school websites', 'business websites', 'Eastern Cape technology'],
  alternates: { canonical: '/' },
  openGraph: {
    title: 'Age Thirty4 Technologies',
    description: 'Custom software and practical digital systems for communities and organisations across South Africa.',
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
