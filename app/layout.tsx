import type { Metadata } from 'next'
import './globals.css'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import CosmicBadge from '@/components/CosmicBadge'
import ScrollToTop from '@/components/ScrollToTop'
import { getSiteSettings } from '@/lib/content'
import { getMetafieldValue } from '@/lib/cosmic'

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSiteSettings()
  const name = getMetafieldValue(settings?.metadata?.site_name) || 'Vote 4 Kids'
  const tagline =
    getMetafieldValue(settings?.metadata?.tagline) ||
    'Supporting awareness for important causes like helping at-risk kids and animals.'
  return {
    title: { default: name, template: `%s | ${name}` },
    description: tagline,
  }
}

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const settings = await getSiteSettings()
  const bucketSlug = process.env.COSMIC_BUCKET_SLUG as string

  return (
    <html lang="en">
      <head>
        <link
          rel="icon"
          href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>💚</text></svg>"
        />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
        {/* Console capture script for dashboard debugging */}
        <script src="/dashboard-console-capture.js" />
              <script defer src="https://insights.cosmicinsights.dev/script.js" data-project="6b1f4930ba8e1b27ddf1e4ca"></script>
      </head>
      <body className="font-sans">
        <ScrollToTop />
        <Header settings={settings} />
        <main>{children}</main>
        <Footer settings={settings} />
        <CosmicBadge bucketSlug={bucketSlug} />
      </body>
    </html>
  )
}