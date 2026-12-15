import { revalidateTag } from 'next/cache'
import { isValidSecret } from '@/lib/security/secrets'

const contentTags = new Set([
  'homePage',
  'service',
  'testimonial',
  'siteSettings',
  'employmentPosting',
  'communityOrganization',
  'resourcePage',
  'contentPage',
])

export async function POST(request: Request) {
  const url = new URL(request.url)
  const secret = url.searchParams.get('secret') || request.headers.get('x-revalidate-secret')

  if (!isValidSecret(secret, process.env.SANITY_REVALIDATE_SECRET)) {
    return Response.json({ message: 'Invalid revalidation secret' }, { status: 401 })
  }

  let type: string | undefined
  try {
    const body = await request.json()
    type = typeof body?._type === 'string' ? body._type : undefined
  } catch {
    type = undefined
  }

  const tags = type && contentTags.has(type) ? [type] : Array.from(contentTags)
  tags.forEach((tag) => revalidateTag(tag, 'max'))

  return Response.json({ revalidated: true, tags, now: Date.now() })
}
