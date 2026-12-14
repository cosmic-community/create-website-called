import Link from 'next/link'
import { getMetafieldValue } from '@/lib/cosmic'
import type { SiteSettings } from '@/types'

interface HeaderProps {
  settings: SiteSettings | null
}

export default function Header({ settings }: HeaderProps) {
  const siteName = getMetafieldValue(settings?.metadata?.site_name) || 'Vote 4 Kids'

  return (
    <header className="sticky top-0 z-40 border-b border-slate-100 bg-white/95 backdrop-blur">
      <div className="flex h-1.5">
        <div className="flex-1 bg-brand-green" />
        <div className="flex-1 bg-brand-purple" />
        <div className="flex-1 bg-brand-yellow" />
        <div className="flex-1 bg-brand-blue" />
      </div>
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-6 py-4">
        <Link href="/" className="flex items-center gap-2 text-2xl font-extrabold text-brand-green-dark">
          <span aria-hidden="true">💚</span>
          {siteName}
        </Link>
        <nav className="flex items-center gap-5 text-sm font-semibold text-slate-700">
          <Link href="/" className="hover:text-brand-purple-dark">
            Home
          </Link>
          <Link href="/causes" className="hover:text-brand-purple-dark">
            Causes
          </Link>
          <Link
            href="/causes"
            className="rounded-full bg-brand-yellow px-5 py-2 font-bold text-slate-900 transition hover:bg-brand-yellow-dark hover:text-white"
          >
            Donate
          </Link>
        </nav>
      </div>
    </header>
  )
}