import type { Metadata, Viewport } from 'next'
import './globals.css'

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  themeColor: '#0d0d0d',
}

export const metadata: Metadata = {
  title: 'Gowtham Royal Vikramadithya — ML & Quantum Engineer',
  description:
    'Portfolio of Gowtham Royal Vikramadithya — B.Tech CSE (AI&DS) student specializing in Machine Learning, Quantum Computing, and Data Science.',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="dark">
      <body className="antialiased bg-[#0d0d0d] text-white">
        {children}
      </body>
    </html>
  )
}
