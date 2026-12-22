import { formatUpdatedAt } from '../lib/dates'
import { describePlace, describeWhen, listDates } from '../lib/schedule'
import type { DateString, EventItem } from '../types'

type EventFactsProps = {
  event: EventItem
  today: DateString
}

/** Lo que hace falta para ir: entrada, fecha, horario y lugar. */
function EventFacts({ event, today }: EventFactsProps) {
  const hours =
    event.hours ??
    (event.time ? `Desde las ${event.time}` : 'Horario a confirmar')

  return (
    <aside
      aria-label="Fecha, lugar y entrada"
      className="bg-sheet p-6 md:p-9 flex flex-col gap-7 text-[17px] leading-relaxed lg:col-start-2 lg:row-span-2 lg:sticky lg:top-[100px]"
    >
      <div>
        <p className="font-display font-black text-[42px] leading-none text-crimson">
          Gratis
        </p>
        {event.note && <p className="font-semibold mt-3">{event.note}</p>}
      </div>
      <div>
        <p className="font-bold text-xl leading-snug">
          {event.dates ? listDates(event.dates) : describeWhen(event, today)}
        </p>
        <p>{hours}</p>
      </div>
      <div>
        <p className="font-bold">{event.venue ?? 'Lugar a confirmar'}</p>
        {event.address && <p>{event.address}</p>}
        <p>{describePlace(event)}</p>
      </div>
      <p className="text-[15px] leading-normal">
        {formatUpdatedAt(event.updatedAt)}. Las fechas pueden cambiar.
      </p>
    </aside>
  )
}

export default EventFacts
