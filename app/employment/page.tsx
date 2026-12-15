import { getActiveEmploymentPostings } from '@/lib/sanity/fetch'
import EmploymentClient from '../components/pages/EmploymentClient'

const fallbackPositions = [
  {
    title: 'Senior Bookkeeper',
    qualifications: [
      'Experience with bookkeeping and accounting principles',
      'Proficiency in QuickBooks Online',
      'Strong attention to detail',
      'Excellent communication skills',
    ],
  },
]

export default async function Employment() {
  const postings = await getActiveEmploymentPostings()
  const positions = postings === null
    ? fallbackPositions
    : postings.map((posting) => ({
        title: posting.title,
        summary: posting.summary,
        qualifications: posting.qualifications || [],
        location: posting.location,
        employmentType: posting.employmentType,
      }))

  return <EmploymentClient positions={positions} />
}
