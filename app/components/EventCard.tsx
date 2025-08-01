import Image from 'next/image'

type Event = {
  id: string
  title: string
  description: string
  event_date: string
  image_url: string
  tier: string
}

const tierColors: Record<string, string> = {
  free: 'bg-green-100 text-green-800',
  silver: 'bg-gray-200 text-gray-800',
  gold: 'bg-yellow-100 text-yellow-800',
  platinum: 'bg-purple-100 text-purple-800',
}

export default function EventCard({ event }: { event: Event }) {
  return (
    <div className="border rounded p-4 shadow-md bg-white">
      <Image
        src={event.image_url}
        alt={event.title}
        width={500}
        height={500}
        className="w-full h-40 object-cover rounded mb-4"
      />
      <h2 className="text-lg font-bold text-gray-900">{event.title}</h2>
      <p className="text-sm text-gray-600">{event.description}</p>
      <p className="text-sm text-gray-500 mt-1">
        Date: {new Date(event.event_date).toLocaleDateString()}
      </p>
      <span
        className={`text-xs px-2 py-1 mt-2 inline-block rounded ${tierColors[event.tier]}`}
      >
        {event.tier.toUpperCase()}
      </span>
    </div>
  )
}
