import { Link } from 'react-router'
import type { AgendaDay } from '../lib/agenda'
import {
  addDays,
  capitalize,
  dayNumber,
  formatRange,
  weekday,
  weekdayName,
} from '../lib/dates'
import {
  describePlace,
  describeWhen,
  isLongRunning,
  nextDate,
  occursOn,
} from '../lib/schedule'
import type { EventItem } from '../types'
import { CATEGORY_COLORS } from './categoryColors'

type WeekAgendaProps = {
  /** Ordenados por fecha. */
  events: EventItem[]
  day: AgendaDay
}

function WeekAgenda({ events, day: { today, started } }: WeekAgendaProps) {
  const lastDate = addDays(today, 6)
  const dated = events.filter((event) => !isLongRunning(event))
  const anyDay = events.filter(
    (event) => isLongRunning(event) && nextDate(event, today, lastDate),
  )
  const week = Array.from({ length: 7 }, (_, index) => {
    const date = addDays(today, index)
    return {
      date,
      events: dated
        .filter((event) => occursOn(event, date))
        .sort((a, b) => (a.time ?? '99').localeCompare(b.time ?? '99')),
    }
  })

  return (
    <section
      id="agenda-semanal"
      className="flex flex-col gap-8 sm:gap-10 scroll-mt-28"
    >
      <div className="flex flex-col gap-4">
        <h2 className="section-title">
          {started ? 'Esta semana' : 'Primera semana de enero'}
        </h2>
        <p className="text-base sm:text-lg">{formatRange(today, lastDate)}</p>
      </div>

      <ol className="grid grid-cols-1 xl:grid-cols-7 gap-8 xl:gap-3">
        {week.map(({ date, events: dayEvents }) => {
          const isToday = started && date === today
          return (
            <li
              key={date}
              className="grid grid-cols-[100px_minmax(0,1fr)] xl:grid-cols-1 xl:content-start gap-4"
            >
              <h3
                className={`font-display leading-none self-start p-3 ${isToday ? 'bg-crimson text-sheet' : 'bg-sheet'}`}
              >
                <span className="block text-[14px] font-bold">
                  {isToday ? 'Hoy' : capitalize(weekdayName(weekday(date)))}
                </span>
                <span className="block font-black text-[38px] tracking-tight mt-1.5">
                  {dayNumber(date)}
                </span>
              </h3>
              <div className="flex flex-col gap-3">
                {dayEvents.map((event) => (
                  <Link
                    key={event.slug}
                    to={`/actividades/${event.slug}`}
                    className={`block p-3 ${CATEGORY_COLORS[event.category]}`}
                  >
                    <span className="block text-[14px] font-semibold">
                      {event.time ?? 'Horario a confirmar'}
                    </span>
                    <span className="block font-display font-extrabold text-[15px] leading-snug mt-1">
                      {event.title}
                    </span>
                    <span className="block text-[14px] leading-snug mt-1.5">
                      {event.city}
                    </span>
                  </Link>
                ))}
                {dayEvents.length === 0 && (
                  <p className="text-[15px] leading-snug p-3">
                    Sin fechas para este día
                  </p>
                )}
              </div>
            </li>
          )
        })}
      </ol>

      {anyDay.length > 0 && (
        <div className="flex flex-col gap-4">
          <h3 className="font-display font-black text-xl sm:text-2xl tracking-tight">
            Para ir cualquier día
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {anyDay.map((event) => (
              <Link
                key={event.slug}
                to={`/actividades/${event.slug}`}
                className={`block p-4 text-[14px] leading-snug ${CATEGORY_COLORS[event.category]}`}
              >
                <span className="block font-display font-extrabold text-base leading-snug">
                  {event.title}
                </span>
                <span className="block mt-1.5">{describePlace(event)}</span>
                <span className="block font-semibold mt-1.5">
                  {describeWhen(event, today)}
                </span>
              </Link>
            ))}
          </div>
        </div>
      )}
    </section>
  )
}

export default WeekAgenda
