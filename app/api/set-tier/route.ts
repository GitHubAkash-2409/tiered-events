import { currentUser, clerkClient } from '@clerk/nextjs/server'
import { NextResponse } from 'next/server'

// Allowed tiers
const validTiers = ['free', 'silver', 'gold', 'platinum'] as const
type Tier = (typeof validTiers)[number]

// Type guard for tier
function isTier(value: unknown): value is Tier {
  return typeof value === 'string' && (validTiers as readonly string[]).includes(value)
}

// Safe JSON parse helper
async function parseJsonBody(req: Request): Promise<unknown> {
  try {
    return await req.json()
  } catch (err) {
    throw new Error('Invalid JSON')
  }
}

// Extract stringifiable message from unknown
function getErrorMessage(err: unknown): string {
  if (err instanceof Error) return err.message
  try {
    return JSON.stringify(err)
  } catch {
    return String(err)
  }
}

export async function POST(req: Request) {
  const user = await currentUser()
  if (!user) {
    return NextResponse.json({ error: 'Not logged in' }, { status: 401 })
  }

  let body: unknown
  try {
    body = await parseJsonBody(req)
  } catch (err: unknown) {
    return NextResponse.json({ error: 'Invalid JSON' }, { status: 400 })
  }

  // Expect body to be an object with 'tier'
  if (
    typeof body !== 'object' ||
    body === null ||
    !('tier' in body) ||
    !isTier((body as Record<string, unknown>).tier)
  ) {
    return NextResponse.json({ error: 'Invalid tier' }, { status: 400 })
  }

  const tier = (body as Record<string, unknown>).tier as Tier

  try {
    const client = await clerkClient()
    const existing = await client.users.getUser(user.id)
    const existingMetadata = existing.publicMetadata ?? {}

    await client.users.updateUser(user.id, {
      publicMetadata: {
        ...existingMetadata,
        tier,
      },
    })

    return NextResponse.json({ tier })
  } catch (err: unknown) {
    console.error('Failed to update tier for user', user.id, 'error:', err)
    return NextResponse.json(
      { error: 'Failed to update tier', details: getErrorMessage(err) },
      { status: 500 }
    )
  }
}
