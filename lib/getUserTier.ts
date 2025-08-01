import { currentUser } from '@clerk/nextjs/server'

export async function getUserTier() {
  const user = await currentUser()
  if (!user) return 'free'

  // console.log("<<<<user>>>>", user)

  const tier = user.publicMetadata?.tier as string | undefined
  return tier || 'free'
}
