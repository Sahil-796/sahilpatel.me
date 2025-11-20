import type { Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const _geist = Geist({ subsets: ["latin"] });
const _geistMono = Geist_Mono({ subsets: ["latin"] });


export const metadata: Metadata = {
  title: 'Sahil Patel',
  description: 'developer portfolio',
  images: [
    {
      url: 'https://pbs.twimg.com/profile_images/1990434301100670977/zbDKqXGy_400x400.jpg',
      width: 1200,
      height: 630,
      alt: "Sahil Patel",
    },
  ],
  icons: {
    icon: '/pfp.png',         // MUST start with /
    apple: '/pfp.png',        // Recommended 180×180
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
