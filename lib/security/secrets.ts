import { timingSafeEqual } from 'crypto'

export function isValidSecret(provided: string | null | undefined, expected: string | undefined) {
  if (!provided || !expected) return false

  const providedBuffer = Buffer.from(provided)
  const expectedBuffer = Buffer.from(expected)

  if (providedBuffer.length !== expectedBuffer.length) return false
  return timingSafeEqual(providedBuffer, expectedBuffer)
}
