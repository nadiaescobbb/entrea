import { PHOTOS } from '../data/photos'
import { dayNumber, monthName, weekday, weekdayName } from '../lib/dates'
import type { DateString, EventItem } from '../types'
import { CATEGORY_COLORS } from './categoryColors'

type EventCoverProps = {
  event: EventItem
  /** Fecha que se destaca: la próxima, o la de cierre si ya empezó. */
  date: DateString
  ongoing: boolean
}

function EventCover({ event, date, ongoing }: EventCoverProps) {
  const photo = PHOTOS.events[event.slug]

  if (photo) {
    return (
      <figure>
        <div className="relative aspect-[4/3] md:aspect-[16/9] overflow-hidden bg-cutout stamp-cut">
          <img
            src={photo.src}
            alt={photo.alt}
            style={{ objectPosition: photo.position }}
            className="w-full h-full object-cover"
          />
          <p className="absolute -top-px -left-px bg-sheet pt-4 pl-5 pr-5 pb-4 font-display font-bold text-base leading-none">
            {ongoing && <span className="block mb-2.5">hasta el</span>}
            <b className="block font-black text-[clamp(48px,7vw,84px)] tracking-tight leading-[.85]">
              {dayNumber(date)}
            </b>
            <span className="block mt-2.5">
              {!ongoing && `${weekdayName(weekday(date)).slice(0, 3)} `}
              {monthName(date).slice(0, 3)}
            </span>
          </p>
        </div>
        <figcaption className="text-[15px] mt-3">{photo.alt}</figcaption>
      </figure>
    )
  }

  // En la portada, el blanco de "Fiestas populares" se perdería contra el fondo.
  const color =
    event.category === 'Fiestas populares'
      ? 'bg-cutout text-crimson'
      : CATEGORY_COLORS[event.category]

  return (
    <p
      className={`stamp-cut p-7 flex flex-wrap items-end justify-between gap-x-8 gap-y-3 font-display font-extrabold text-[clamp(18px,2.4vw,26px)] leading-none ${color}`}
    >
      <span>
        {ongoing ? 'hasta el' : weekdayName(weekday(date))}
        <b className="block font-black text-[clamp(110px,20vw,220px)] leading-[.8] tracking-[-.04em] mt-3.5">
          {dayNumber(date)}
        </b>
      </span>
      <span>{monthName(date)}</span>
    </p>
  )
}

export default EventCover
