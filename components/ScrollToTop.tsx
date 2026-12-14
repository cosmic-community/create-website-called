'use client'

import { useEffect } from 'react'
import { usePathname } from 'next/navigation'

// Scrolls the window to the top whenever the route changes.
// Skips scrolling when the URL has a hash so in-page anchors keep working.
export default function ScrollToTop() {
  const pathname = usePathname()

  useEffect(() => {
    if (window.location.hash) return
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior })
  }, [pathname])

  return null
}
