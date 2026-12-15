import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { getResourcePageBySlug, getSiteSettings } from '@/lib/sanity/fetch'
import ResourceChecklistClient from '@/app/components/pages/ResourceChecklistClient'

const slug = 'year-end-corporate-tax-checklist'

export async function generateMetadata(): Promise<Metadata> {
  const resource = await getResourcePageBySlug(slug)

  return {
    title: resource?.seo?.title || resource?.title || 'Resource',
    description: resource?.seo?.description || resource?.description || 'Accounting resources from Every Bean Counts.',
  }
}

export default async function ResourcePage() {
  const [resource, settings] = await Promise.all([
    getResourcePageBySlug(slug),
    getSiteSettings(),
  ])

  if (!resource) notFound()

  const phone = settings?.phone || '(780) 758-8776'
  const email = settings?.email || 'info@everybeancounts.ca'

  return (
    <ResourceChecklistClient
      resource={{
        title: resource.title,
        description: resource.description,
        sections: resource.sections || [],
      }}
      contact={{
        phone,
        phoneHref: `tel:+1${phone.replace(/\D/g, '').replace(/^1/, '')}`,
        email,
        emailHref: `mailto:${email}`,
      }}
    />
  )
}
