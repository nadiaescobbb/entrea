import { useEffect, useRef, useState } from 'react'
import type { EventMatch } from '../lib/filters'
import type { DateString } from '../types'
import EventCard from './EventCard'

const FIRST_PAGE = 9
const NEXT_PAGE = 18

// Grilla irregular: ancho de cada estampilla y si lleva color de fondo.
const SLOTS = [
  { span: 'col-span-1 sm:col-span-3 lg:col-span-3', colored: false },
  { span: 'col-span-1 sm:col-span-3 lg:col-span-4', colored: true },
  { span: 'col-span-2 sm:col-span-4 lg:col-span-5', colored: false },
  { span: 'col-span-1 sm:col-span-2 lg:col-span-5', colored: false },
  { span: 'col-span-1 sm:col-span-2 lg:col-span-3', colored: true },
  { span: 'col-span-2 sm:col-span-4 lg:col-span-4', colored: false },
  { span: 'col-span-1 sm:col-span-3 lg:col-span-4', colored: true },
  { span: 'col-span-1 sm:col-span-3 lg:col-span-5', colored: false },
  { span: 'col-span-2 sm:col-span-6 lg:col-span-3', colored: true },
]

type EventGridProps = {
  matches: EventMatch[]
  today: DateString
}

function EventGrid({ matches, today }: EventGridProps) {
  const [visible, setVisible] = useState(FIRST_PAGE)
  const firstNewRef = useRef<HTMLAnchorElement>(null)
  const remaining = matches.length - visible

  // Al ver más, el foco pasa a la primera tarjeta nueva.
  useEffect(() => {
    if (visible > FIRST_PAGE) firstNewRef.current?.focus()
  }, [visible])

  const firstNew = visible > FIRST_PAGE ? Math.max(FIRST_PAGE, visible - NEXT_PAGE) : -1

  return (
    <div className="flex flex-col gap-10">
      <div className="grid grid-cols-2 sm:grid-cols-6 lg:grid-cols-12 gap-4 sm:gap-6 lg:gap-8 items-stretch">
        {matches.slice(0, visible).map((match, index) => {
          const slot = SLOTS[index % SLOTS.length]
          return (
            <EventCard
              key={match.event.slug}
              ref={index === firstNew ? firstNewRef : undefined}
              match={match}
              today={today}
              colored={slot?.colored ?? false}
              className={`block ${slot?.span ?? ''}`}
            />
          )
        })}
      </div>
      {remaining > 0 && (
        <button
          type="button"
          onClick={() => setVisible((count) => count + NEXT_PAGE)}
          className="button self-center bg-crimson"
        >
          Ver más (quedan {remaining})
        </button>
      )}
    </div>
  )
}

export default EventGrid
