import type { Metadata, Viewport } from "next"
import { Source_Code_Pro } from "next/font/google"
import { ReactNode } from "react"
import "./globals.css"


const meta = {
  title: 'kuiz.day - Learn something new every day',
  description: 'Create Kahoot-style quizzes in seconds with kuiz.day’s AI-based quiz generator. Fun, interactive, and perfect for any topic or skill level!',
}

export const metadata: Metadata = {
  ...meta,
  icons: {
    icon: '/icon.svg',
  },
  openGraph: {
    url: 'https://kuiz.day',
    siteName: 'kuiz.day',
    ...meta,
    images: [
      {
        url: 'https://kuiz.day/og.jpg',
        alt: 'kuiz.day',
        width: 620,
        height: 427,
      },
    ],
    type: 'website',
  },
  twitter: {
    ...meta,
    card: 'summary_large_image',
    images: ['https://kuiz.day/og.jpg'],
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
}


// FONTS
const mono = Source_Code_Pro({})


interface Props {
  children: ReactNode
}

export default async function RootLayout({ children, }: Props) {
  return <html
    style={{
      '--font-mono': mono.style.fontFamily,
    } as React.CSSProperties}>
    <body>{children}</body>
  </html>
}
