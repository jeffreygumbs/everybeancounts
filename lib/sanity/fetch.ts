import { draftMode } from 'next/headers'
import { sanityClient, sanityPreviewClient } from './client'
import {
  activeCommunityOrganizationsQuery,
  activeEmploymentPostingsQuery,
  homePageQuery,
  resourcePageBySlugQuery,
  resourcePagesQuery,
  serviceBySlugQuery,
  servicesQuery,
  siteSettingsQuery,
  testimonialsQuery,
} from './queries'
import type {
  SanityCommunityOrganization,
  SanityEmploymentPosting,
  SanityHomePage,
  SanityResourcePage,
  SanityService,
  SanitySiteSettings,
  SanityTestimonial,
} from './types'

const revalidate = 3600

async function fetchSanity<T>(query: string, tags: string[], params: Record<string, string> = {}): Promise<T | null> {
  try {
    const { isEnabled: isPreviewEnabled } = await draftMode()
    const client = isPreviewEnabled && process.env.SANITY_API_READ_TOKEN ? sanityPreviewClient : sanityClient

    return await client.fetch<T>(query, params, isPreviewEnabled && process.env.SANITY_API_READ_TOKEN
      ? { cache: 'no-store' }
      : { next: { revalidate, tags } }
    )
  } catch (error) {
    console.error('Sanity content fetch failed:', error)
    return null
  }
}

export function getHomePage() {
  return fetchSanity<SanityHomePage>(homePageQuery, ['homePage'])
}

export function getServices() {
  return fetchSanity<SanityService[]>(servicesQuery, ['service'])
}

export function getTestimonials() {
  return fetchSanity<SanityTestimonial[]>(testimonialsQuery, ['testimonial'])
}

export function getSiteSettings() {
  return fetchSanity<SanitySiteSettings>(siteSettingsQuery, ['siteSettings'])
}

export function getActiveEmploymentPostings() {
  return fetchSanity<SanityEmploymentPosting[]>(activeEmploymentPostingsQuery, ['employmentPosting'])
}

export function getActiveCommunityOrganizations() {
  return fetchSanity<SanityCommunityOrganization[]>(activeCommunityOrganizationsQuery, ['communityOrganization'])
}

export function getResourcePages() {
  return fetchSanity<SanityResourcePage[]>(resourcePagesQuery, ['resourcePage'])
}

export function getResourcePageBySlug(slug: string) {
  return fetchSanity<SanityResourcePage>(resourcePageBySlugQuery, ['resourcePage'], { slug })
}

export function getServiceBySlug(slug: string) {
  return fetchSanity<SanityService>(serviceBySlugQuery, ['service'], { slug })
}
