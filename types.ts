export interface CosmicImage {
  url: string
  imgix_url: string
}

export type CosmicSelect = string | { key: string; value: string }

export interface CosmicObject {
  id: string
  slug: string
  title: string
  type: string
  created_at?: string
  modified_at?: string
}

export interface Cause extends CosmicObject {
  type: 'causes'
  metadata: {
    summary?: string
    description?: string
    cause_image?: CosmicImage
    category?: CosmicSelect
    fundraising_goal?: number | string
    amount_raised?: number | string
    donation_link?: string
    featured?: boolean | string
  }
}

export interface HomePageContent extends CosmicObject {
  type: 'home-page'
  metadata: {
    headline?: string
    subheadline?: string
    hero_image?: CosmicImage
    mission_statement?: string
    founder_name?: string
    founder_photo?: CosmicImage
    founder_message?: string
    featured_causes?: Cause[]
  }
}

export interface SiteSettings extends CosmicObject {
  type: 'site-settings'
  metadata: {
    site_name?: string
    tagline?: string
    color_green?: string
    color_purple?: string
    color_yellow?: string
    color_blue?: string
    contact_email?: string
    donation_note?: string
  }
}