import { getResourcePages } from '@/lib/sanity/fetch'
import ResourcesClient from '../components/pages/ResourcesClient'

const fallbackChecklists = [
  { name: 'Year-End Corporate Tax Checklist', href: '/resources/year-end-corporate-tax-checklist' },
  { name: 'Bookkeeping Checklist', href: '/resources/bookkeeping-checklist' },
  { name: 'Personal Tax Checklist', href: '/resources/personal-tax-checklist' },
]

export default async function Resources() {
  const resources = await getResourcePages()
  const checklists = resources === null
    ? fallbackChecklists
    : resources
        .filter((resource) => resource.slug?.current)
        .map((resource) => ({
          name: resource.title,
          href: `/resources/${resource.slug.current}`,
          description: resource.description,
        }))

  return <ResourcesClient checklists={checklists} />
}
