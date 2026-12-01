import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { siteName, siteUrl } from '@/lib/seo'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  metadataBase: siteUrl,
  title: { default: siteName, template: '%s | Ingveri Cat' },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    // browser extensions (e.g. Night Eye) add attributes to <html> before React loads
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* browsers cache icons by URL: bump ?v= whenever the icon files change */}
        <link rel="icon" type="image/png" href="/favicon/favicon-96x96.png?v=2" sizes="96x96" />
        <link rel="shortcut icon" href="/favicon/favicon.ico?v=2" />
        <link rel="apple-touch-icon" sizes="180x180" href="/favicon/apple-touch-icon.png?v=2" />
        <meta name="apple-mobile-web-app-title" content="Ingveri Cat" />
        <link rel="manifest" href="/favicon/site.webmanifest" />
      </head>
      <body className={inter.className}>{children}</body>
    </html>
  )
}