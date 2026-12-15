import type { PortableTextBlock } from '@portabletext/types'

export type SanitySlug = {
  current: string
}

export type SanityCta = {
  label?: string
  url?: string
}

export type SanityStat = {
  _key: string
  value?: string
  label?: string
}

export type SanityPricingCard = {
  _key: string
  title?: string
  price?: string
  description?: string
}

export type SanityFeature = {
  _key: string
  title?: string
  description?: string
  icon?: string
}

export type SanitySeo = {
  title?: string
  description?: string
}

export type SanityService = {
  _id: string
  title: string
  slug: SanitySlug
  excerpt?: string
  price?: string
  priceNote?: string
  icon?: string
  order?: number
  featured?: boolean
  features?: SanityFeature[]
  body?: PortableTextBlock[]
  seo?: SanitySeo
}

export type SanityHomePage = {
  heroEyebrow?: string
  heroTitle?: string
  heroSubtitle?: string
  primaryCta?: SanityCta
  secondaryCta?: SanityCta
  heroBadge?: string
  stats?: SanityStat[]
  pricingHighlights?: SanityPricingCard[]
  seo?: SanitySeo
}

export type SanityTestimonial = {
  _id: string
  quote: string
  author: string
  company?: string
  featured?: boolean
  order?: number
}

export type SanitySiteSettings = {
  businessName?: string
  phone?: string
  email?: string
  locationSummary?: string
  hoursSummary?: string
  appointmentNote?: string
  footerDescription?: string
  bookingCta?: SanityCta
}

export type SanityEmploymentPosting = {
  _id: string
  title: string
  slug?: SanitySlug
  location?: string
  employmentType?: string
  summary?: string
  qualifications?: string[]
  active?: boolean
  order?: number
}

export type SanityCommunityOrganization = {
  _id: string
  name: string
  description?: string
  url?: string
  category?: string
  active?: boolean
  order?: number
}

export type SanityContentSection = {
  _key: string
  heading: string
  intro?: string
  items?: string[]
}

export type SanityResourcePage = {
  _id: string
  title: string
  slug: SanitySlug
  description?: string
  sections?: SanityContentSection[]
  seo?: SanitySeo
}
