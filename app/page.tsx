import { supabase } from '@/lib/supabaseClient'
import { getUserTier } from '@/lib/getUserTier'
import EventCard from './components/EventCard'
import TierSwitcher from './components/TierSwitcher'

const tierRank = {
  free: 1,
  silver: 2,
  gold: 3,
  platinum: 4,
} as const

type Tier = keyof typeof tierRank

function isTier(t: string | undefined): t is Tier {
  return t === 'free' || t === 'silver' || t === 'gold' || t === 'platinum'
}

export default async function HomePage() {
  const userTier = await getUserTier()
  const userTierKey: Tier = isTier(userTier) ? userTier : 'free'
  const userTierRank = tierRank[userTierKey]

  // console.log("<<<<<userTier>>>>>", userTier)

  // console.log("<<<<<<<<userTierKey>>>>>>>>", userTierKey)

  // console.log("<<<<<<<<<<userTierRank>>>>>>>>>>", userTierRank)

  const { data: events, error } = await supabase
    .from('events')
    .select('*')
    .order('event_date', { ascending: true })

    // console.log("<<<<<<<<<<data: events, error >>>>>>>>>>", events, error)

  if (error) {
    return (
      <div className="p-6 text-red-600 bg-red-50 border border-red-200 rounded-lg shadow-sm mt-20 max-w-2xl mx-auto">
        Error loading events: {error.message}
      </div>
    )
  }

  const visibleEvents = events?.filter(
    (e) => tierRank[e.tier as Tier] <= userTierRank
  )

  // console.log("<<<<<<<<<visibleEvents>>>>>>>>>", visibleEvents)

  const lockedEvents = events?.filter(
    (e) => tierRank[e.tier as Tier] > userTierRank
  )

  // console.log("<<<<<<<<lockedEvents>>>>>>>>", lockedEvents)

  return (
    <main className="pt-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <header className="mb-10 text-center">
        <h1 className="text-xl sm:text-xl md:text-4xl lg:text-6xl xl:text-6xl bg-gradient-to-r from-[#00FFF7] to-[#E4FF63] text-transparent bg-clip-text">
          Events for Tier <span className="text-[#00FFF7] underline">{userTierKey}</span>
        </h1>
        <p className="mt-2 text-lg text-gray-500">
          Unlock more by upgrading your membership.
        </p>
      </header>

      {/* Visible Events */}
      <section>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleEvents?.map((event) => (
            <EventCard key={event.id} event={event} />
          ))}
        </div>
      </section>

      {/* Tier Switcher */}
      <section className="mt-12 justify-center">
        <TierSwitcher />
      </section>

      {/* Locked Events */}
      {lockedEvents?.length > 0 && (
        <section className="mt-16">
          <h2 className="text-2xl font-bold text-gray-700 dark:text-gray-200 mb-6">
            🔒 Locked Events
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 opacity-60">
            {lockedEvents.map((event) => (
              <div key={event.id}>
                <EventCard event={event} />
                <p className="text-sm text-red-500 mt-2 text-center">
                  Upgrade to <span className="font-semibold uppercase">{event.tier}</span> to access this event.
                </p>
              </div>
            ))}
          </div>
        </section>
      )}
    </main>
  )
}
