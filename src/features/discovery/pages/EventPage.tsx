import { Link, useLoaderData, useParams } from 'react-router'
import NotFoundPage from '../../../app/NotFoundPage'
import { useDocumentTitle } from '../../../shared/lib/useDocumentTitle'
import type { eventsLoader } from '../api/events'
import EventCard from '../components/EventCard'
import EventCover from '../components/EventCover'
import EventFacts from '../components/EventFacts'
import { useListSearch } from '../components/useListSearch'
import { agendaDay } from '../lib/agenda'
import { relatedEvents } from '../lib/filters'
import {
  describePlace,
  isOngoing,
  lastDay,
  nextDate,
} from '../lib/schedule'
import type { EventItem } from '../types'

function EventPage() {
  const { slug } = useParams()
  const events = useLoaderData<typeof eventsLoader>()
  const event = events.find((item) => item.slug === slug)

  return event ? (
    <EventDetail event={event} events={events} />
  ) : (
    <NotFoundPage />
  )
}

type EventDetailProps = {
  event: EventItem
  events: EventItem[]
}

function EventDetail({ event, events }: EventDetailProps) {
  useDocumentTitle(`${event.title} | Entrea`)

  const listSearch = useListSearch()
  const { today } = agendaDay()
  const next = nextDate(event, today)
  const ongoing = next !== null && isOngoing(event, today)
  const related = relatedEvents(event, events, today, 2)

  return (
    <>
      <Link
        to={{ pathname: '/', search: listSearch, hash: 'actividades' }}
        className="inline-flex items-center min-h-[44px] mt-1 mb-4 px-[18px] bg-sheet font-semibold hover:bg-charcoal hover:text-sheet"
      >
        Volver a las actividades
      </Link>

      <article className="grid gap-6 lg:gap-8 lg:grid-cols-[minmax(0,1fr)_400px] lg:items-start">
        {!next && (
          <div className="bg-charcoal text-sheet px-5 py-4 lg:col-span-2">
            <p className="font-display font-black text-xl">Este evento ya pasó</p>
            <p>Dejamos la ficha para que puedas consultarla.</p>
          </div>
        )}

        <div className="bg-sheet p-6 md:p-9 lg:p-11 min-w-0 flex flex-col gap-8 lg:col-start-1">
          <div className="flex flex-col gap-4">
            <h1 className="font-display font-black text-[clamp(30px,5.2vw,56px)] leading-[1.02] tracking-tight uppercase text-crimson text-balance wrap-break-word">
              {event.title}
            </h1>
            <p className="text-lg">
              {event.category} en {describePlace(event)}
            </p>
          </div>
          <EventCover
            event={event}
            date={ongoing || !next ? lastDay(event) : next}
            ongoing={ongoing}
          />
          {event.summary && (
            <p className="text-xl leading-relaxed max-w-[62ch]">{event.summary}</p>
          )}
        </div>

        <EventFacts event={event} today={today} />

        <div className="bg-sheet p-6 md:p-9 lg:p-11 flex flex-col items-start gap-4 lg:col-start-1">
          <h2 className="font-display font-black text-[26px] leading-tight">
            ¿Organizás este evento?
          </h2>
          <p className="text-[17px] max-w-[65ch]">
            Con una cuenta vas a poder pedir administrarlo, para corregir los
            datos o sumar información.
          </p>
          <Link
            to="/register"
            className="inline-flex items-center min-h-[48px] px-[18px] bg-canvas font-semibold hover:bg-charcoal hover:text-sheet"
          >
            Crear cuenta
          </Link>
        </div>
      </article>

      {related.length > 0 && (
        <section className="mt-[72px] flex flex-col gap-8">
          <h2 className="section-title">Más actividades</h2>
          <div className="grid sm:grid-cols-2 gap-6 md:gap-8">
            {related.map((match, index) => (
              <EventCard
                key={match.event.slug}
                match={match}
                today={today}
                colored={index === 1}
                className="block"
              />
            ))}
          </div>
        </section>
      )}
    </>
  )
}

export default EventPage
