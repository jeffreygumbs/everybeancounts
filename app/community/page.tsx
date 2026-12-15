import { getActiveCommunityOrganizations } from '@/lib/sanity/fetch'
import CommunityClient from '../components/pages/CommunityClient'

const fallbackOrganizations = [
  {
    name: 'Hope Mission',
    description: 'A local charity that supports the homeless and less advantaged through shelters, food, and various community programs.',
    url: 'https://hopemission.com',
    category: 'Local charity',
  },
  {
    name: 'Plan International',
    description: 'An international charity dedicated to equal education for girls abroad.',
    url: 'https://plan-international.org',
    category: 'International charity',
  },
]

export default async function Community() {
  const organizations = await getActiveCommunityOrganizations()
  const items = organizations === null
    ? fallbackOrganizations
    : organizations.map((organization) => ({
        name: organization.name,
        description: organization.description,
        url: organization.url,
        category: organization.category,
      }))

  return <CommunityClient organizations={items} />
}
