import type { Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const _geist = Geist({ subsets: ["latin"] });
const _geistMono = Geist_Mono({ subsets: ["latin"] });

// original profile image
const profileImage = "https://pbs.twimg.com/profile_images/1990434301100670977/zbDKqXGy_400x400.jpg";

// SVG that clips the image into a circle; encode as a data URL so the favicon / apple touch icon can be round
// Use 180x180 which is a typical Apple touch icon size.
const svg = `
<svg xmlns="http://www.w3.org/2000/svg" width="180" height="180" viewBox="0 0 180 180">
  <defs>
    <clipPath id="circle">
      <circle cx="90" cy="90" r="90" />
    </clipPath>
  </defs>
  <image href="${profileImage}" width="180" height="180" clip-path="url(#circle)" preserveAspectRatio="xMidYMid slice" />
</svg>
`;
const roundedIconDataUrl = `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;

export const metadata: Metadata = {
  title: 'Sahil Patel',
  description: 'developer portfolio',
  images: [
    {
      url: profileImage,
      width: 1200,
      height: 630,
      alt: "Sahil Patel",
    },
  ],
  // Use the SVG data URL for both the favicon and the Apple touch icon so it renders with a circular mask.
  // Note: Some platforms (notably older iOS versions) prefer a PNG apple-touch-icon — see note below.
  icons: {
    icon: roundedIconDataUrl,
    apple: roundedIconDataUrl,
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
