import Link from 'next/link'
import { getMetafieldValue } from '@/lib/cosmic'
import type { SiteSettings } from '@/types'

interface FooterProps {
  settings: SiteSettings | null
}

export default function Footer({ settings }: FooterProps) {
  const siteName = getMetafieldValue(settings?.metadata?.site_name) || 'Vote 4 Kids'
  const tagline =
    getMetafieldValue(settings?.metadata?.tagline) ||
    'Supporting awareness for important causes.'
  const email = getMetafieldValue(settings?.metadata?.contact_email)
  const note = getMetafieldValue(settings?.metadata?.donation_note)
  const year = new Date().getFullYear()

  return (
    <footer className="mt-8 bg-slate-900 text-slate-300">
      <div className="flex h-1.5">
        <div className="flex-1 bg-brand-green" />
        <div className="flex-1 bg-brand-purple" />
        <div className="flex-1 bg-brand-yellow" />
        <div className="flex-1 bg-brand-blue" />
      </div>
      <div className="mx-auto grid max-w-6xl gap-8 px-6 py-12 md:grid-cols-3">
        <div>
          <p className="text-2xl font-extrabold text-white">💚 {siteName}</p>
          <p className="mt-3 text-sm">{tagline}</p>
        </div>
        <div>
          <p className="font-semibold text-white">Explore</p>
          <ul className="mt-3 space-y-2 text-sm">
            <li>
              <Link href="/" className="hover:text-brand-yellow">
                Home
              </Link>
            </li>
            <li>
              <Link href="/causes" className="hover:text-brand-yellow">
                Causes
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <p className="font-semibold text-white">Get in touch</p>
          {email && (
            <p className="mt-3 text-sm">
              <a href={`mailto:${email}`} className="hover:text-brand-yellow">
                {email}
              </a>
            </p>
          )}
          {note && <p className="mt-3 text-sm text-slate-400">{note}</p>}
        </div>
      </div>
      <div className="border-t border-slate-800 py-5 text-center text-xs text-slate-500">
        © {year} {siteName}. All rights reserved.
      </div>
    </footer>
  )
}