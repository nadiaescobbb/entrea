import { useRef, useState } from 'react'
import { Link } from 'react-router'
import { PHOTOS } from '../data/photos'
import { describeWhen } from '../lib/schedule'
import {
  PROVINCES,
  type DateString,
  type EventItem,
  type Province,
} from '../types'

const PREVIEW = 6

type ProvinceExplorerProps = {
  /** Ordenados por fecha. */
  events: EventItem[]
  today: DateString
  onPick: (province: Province) => void
}

function ProvinceExplorer({ events, today, onPick }: ProvinceExplorerProps) {
  const [selected, setSelected] = useState<Province>('Mendoza')
  const detailRef = useRef<HTMLDivElement>(null)

  const eventsIn = (province: Province) =>
    events.filter((event) => event.province === province)
  const list = eventsIn(selected)
  const photo = PHOTOS.provinces[selected]

  const select = (province: Province) => {
    setSelected(province)
    // En pantallas chicas el detalle queda debajo de la lista.
    if (window.innerWidth < 1024) {
      detailRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  const selectRandom = () => {
    const others = PROVINCES.filter(
      (province) => province !== selected && eventsIn(province).length > 0,
    )
    const province = others[Math.floor(Math.random() * others.length)]
    if (province) select(province)
  }

  return (
    <section
      id="provincias"
      className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 scroll-mt-28"
    >
      <div className="lg:col-span-5 flex flex-col gap-8">
        <div className="flex flex-col gap-4">
          <h2 className="section-title">Por provincia</h2>
          <p className="text-base sm:text-lg">
            Elegí una provincia y mirá qué hay
          </p>
        </div>
        <div className="grid grid-cols-2 gap-x-2">
          {PROVINCES.map((province) => (
            <button
              key={province}
              type="button"
              aria-pressed={province === selected}
              onClick={() => select(province)}
              className="flex items-center justify-between gap-2 text-left min-h-[48px] px-3 sm:px-4 py-2 hover:bg-sheet aria-pressed:bg-slateink aria-pressed:text-sheet"
            >
              <span className="font-display font-extrabold text-[15px] sm:text-[17px] leading-tight">
                {province}
              </span>
              <span className="text-[15px] tabular-nums">
                {eventsIn(province).length}
                <span className="sr-only"> actividades</span>
              </span>
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={selectRandom}
          className="button self-start bg-cobalt"
        >
          Elegir una al azar
        </button>
      </div>

      <div
        ref={detailRef}
        aria-live="polite"
        className="lg:col-span-7 flex flex-col gap-6 scroll-mt-28"
      >
        {photo && (
          <img
            src={photo.src}
            alt={photo.alt}
            style={{ objectPosition: photo.position }}
            className="w-full aspect-[4/3] sm:aspect-[16/10] object-cover stamp-cut"
          />
        )}
        <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
          <h3 className="font-display font-black text-2xl sm:text-3xl tracking-tight">
            {selected}
          </h3>
          {list.length > 0 && (
            <p className="text-base">
              {list.length} {list.length === 1 ? 'actividad' : 'actividades'}
            </p>
          )}
        </div>
        {list.length > 0 ? (
          <div className="flex flex-col gap-3">
            {list.slice(0, PREVIEW).map((event) => (
              <Link
                key={event.slug}
                to={`/actividades/${event.slug}`}
                className="grid grid-cols-1 sm:grid-cols-[210px_minmax(0,1fr)] gap-x-5 gap-y-1 p-4 bg-sheet text-base hover:bg-charcoal hover:text-sheet"
              >
                <span>{describeWhen(event, today)}</span>
                <span>
                  <span className="block font-semibold">{event.title}</span>
                  <span className="block text-[15px]">
                    {event.city}
                  </span>
                </span>
              </Link>
            ))}
          </div>
        ) : (
          <p className="text-lg max-w-[46ch]">
            Todavía no encontramos fechas publicadas para esta provincia.
          </p>
        )}
        {list.length > PREVIEW && (
          <button
            type="button"
            onClick={() => onPick(selected)}
            className="button self-start bg-crimson"
          >
            Ver las {list.length} de {selected}
          </button>
        )}
      </div>
    </section>
  )
}

export default ProvinceExplorer
