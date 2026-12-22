import type { Ref } from 'react'
import { Link } from 'react-router'
import { PHOTOS } from '../data/photos'
import { dayNumber, monthName, weekday, weekdayName } from '../lib/dates'
import type { EventMatch } from '../lib/filters'
import { describePlace, describeWhen, isLongRunning } from '../lib/schedule'
import type { DateString } from '../types'
import { CATEGORY_COLORS } from './categoryColors'
import { useListSearch } from './useListSearch'

type EventCardProps = {
  match: EventMatch
  today: DateString
  /** true: el fondo de la estampilla toma el color del tema. */
  colored: boolean
  className: string
  ref?: Ref<HTMLAnchorElement>
}

function EventCard({ match, today, colored, className, ref }: EventCardProps) {
  const listSearch = useListSearch()
  const { event, date, ongoing } = match
  const photo = PHOTOS.events[event.slug]
  const color = CATEGORY_COLORS[event.category]
  const background = colored ? color : 'bg-sheet text-charcoal'
  // El bloque de fecha solo necesita margen cuando su color contrasta.
  const flush = colored || event.category === 'Fiestas populares'

  return (
    <Link
      ref={ref}
      to={`/actividades/${event.slug}`}
      state={{ listSearch }}
      className={className}
    >
      <article
        className={`w-full h-full p-3 sm:p-4 flex flex-col gap-4 stamp-cut ${background}`}
      >
        {photo ? (
          <div className="h-[190px] sm:h-[250px] overflow-hidden relative">
            <img
              loading="lazy"
              src={photo.src}
              alt={photo.alt}
              style={{ objectPosition: photo.position }}
              className="w-full h-full object-cover"
            />
            <span
              className={`absolute -top-px -left-px pr-3 pb-2.5 sm:pr-4 sm:pb-3 font-display leading-none ${background}`}
            >
              {ongoing && (
                <span className="block font-bold text-[14px] mb-1.5">hasta el</span>
              )}
              <b className="block font-black text-[34px] sm:text-[46px] tracking-tight leading-[.85]">
                {dayNumber(date)}
              </b>
              <span className="block font-bold text-[14px] mt-1.5">
                {!ongoing && `${weekdayName(weekday(date)).slice(0, 3)} `}
                {monthName(date).slice(0, 3)}
              </span>
            </span>
          </div>
        ) : (
          <div
            className={`h-[150px] sm:h-[200px] flex flex-col justify-between ${color} ${flush ? '' : 'p-3 sm:p-4'}`}
          >
            <span className="font-display font-extrabold text-[14px] sm:text-[15px] leading-tight">
              {event.category}
            </span>
            <span className="font-display leading-none">
              <span className="block font-bold text-[14px] sm:text-base">
                {ongoing ? 'hasta el' : weekdayName(weekday(date))}
              </span>
              <b className="block font-black text-[64px] sm:text-[96px] tracking-tight leading-[.85] mt-1.5">
                {dayNumber(date)}
              </b>
            </span>
          </div>
        )}
        <div className="flex-1 flex flex-col gap-1.5 pb-1 text-[14px] sm:text-[15px] leading-snug">
          <h3 className="font-display font-extrabold text-[15px] sm:text-lg leading-snug">
            {event.title}
          </h3>
          <p>
            {describeWhen(event, today)}
            {event.time && !isLongRunning(event) && `, ${event.time}`}
          </p>
          <p>{describePlace(event)}</p>
        </div>
      </article>
    </Link>
  )
}

export default EventCard
