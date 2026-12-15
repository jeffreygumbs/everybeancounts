import { createClient } from '@sanity/client'

export const sanityProjectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || 'bjbvdt9u'
export const sanityDataset = process.env.NEXT_PUBLIC_SANITY_DATASET || 'production'

export const sanityClient = createClient({
  projectId: sanityProjectId,
  dataset: sanityDataset,
  apiVersion: '2025-01-01',
  useCdn: true,
  perspective: 'published',
})


export const sanityPreviewClient = createClient({
  projectId: sanityProjectId,
  dataset: sanityDataset,
  apiVersion: '2025-01-01',
  useCdn: false,
  perspective: 'drafts',
  token: process.env.SANITY_API_READ_TOKEN,
})
