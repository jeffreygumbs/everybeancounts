import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { getServiceBySlug, getSiteSettings } from '@/lib/sanity/fetch'
import ServiceDetail from '@/app/components/pages/ServiceDetail'

const slug = 'health-spending-account'

export async function generateMetadata(): Promise<Metadata> {
  const service = await getServiceBySlug(slug)

  return {
    title: service?.seo?.title || service?.title || 'Service',
    description: service?.seo?.description || service?.excerpt || 'Professional accounting services from Every Bean Counts.',
  }
}

export default async function ServicePage() {
  const [service, settings] = await Promise.all([
    getServiceBySlug(slug),
    getSiteSettings(),
  ])

  if (!service) notFound()

  return <ServiceDetail service={service} settings={settings} />
}
