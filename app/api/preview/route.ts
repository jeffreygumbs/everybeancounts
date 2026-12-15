import { draftMode } from 'next/headers'
import { redirect } from 'next/navigation'
import { isValidSecret } from '@/lib/security/secrets'

export async function GET(request: Request) {
  const url = new URL(request.url)
  const secret = url.searchParams.get('secret')

  if (!isValidSecret(secret, process.env.SANITY_PREVIEW_SECRET)) {
    return Response.json({ message: 'Invalid preview secret' }, { status: 401 })
  }

  const draft = await draftMode()
  draft.enable()

  const redirectPath = url.searchParams.get('redirect') || '/'
  const safeRedirect = redirectPath.startsWith('/') && !redirectPath.startsWith('//') ? redirectPath : '/'
  redirect(safeRedirect)
}
