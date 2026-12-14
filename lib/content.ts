import { getCosmic } from '@/lib/cosmic-preview'
import { getMetafieldValue, hasStatus } from '@/lib/cosmic'
import type { Cause, HomePageContent, SiteSettings } from '@/types'

const PROPS = ['id', 'title', 'slug', 'type', 'created_at', 'modified_at', 'metadata']

async function fetchObjects<T>(type: string): Promise<T[]> {
  try {
    const { cosmic, previewToken } = await getCosmic()
    const query = cosmic.objects.find({ type }).props(PROPS).depth(1)
    const response = previewToken ? await query.status('any') : await query
    return (response.objects ?? []) as T[]
  } catch (error) {
    if (hasStatus(error) && error.status === 404) {
      return []
    }
    throw new Error(`Failed to fetch ${type}`)
  }
}

export async function getSiteSettings(): Promise<SiteSettings | null> {
  try {
    const items = await fetchObjects<SiteSettings>('site-settings')
    return items[0] ?? null
  } catch (error) {
    console.error('Could not load site settings', error)
    return null
  }
}

export async function getHomePage(): Promise<HomePageContent | null> {
  const items = await fetchObjects<HomePageContent>('home-page')
  return items[0] ?? null
}

function isFeatured(cause: Cause): boolean {
  const value = getMetafieldValue(cause.metadata?.featured).toLowerCase()
  return value === 'true' || value === 'yes'
}

export async function getCauses(): Promise<Cause[]> {
  const causes = await fetchObjects<Cause>('causes')
  // Featured causes first, then alphabetical
  return [...causes].sort((a, b) => {
    const featuredDiff = Number(isFeatured(b)) - Number(isFeatured(a))
    if (featuredDiff !== 0) return featuredDiff
    return a.title.localeCompare(b.title)
  })
}

export async function getCause(slug: string): Promise<Cause | null> {
  try {
    const { cosmic, previewToken } = await getCosmic()
    const query = cosmic.objects.findOne({ type: 'causes', slug }).props(PROPS).depth(1)
    const response = previewToken ? await query.status('any') : await query
    const cause = response.object as Cause | undefined
    return cause ?? null
  } catch (error) {
    if (hasStatus(error) && error.status === 404) {
      return null
    }
    throw new Error('Failed to fetch cause')
  }
}