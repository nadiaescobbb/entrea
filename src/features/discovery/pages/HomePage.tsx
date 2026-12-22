import { useLayoutEffect, useMemo, useRef } from 'react'
import { useLoaderData, useLocation, useSearchParams } from 'react-router'
import { useDocumentTitle } from '../../../shared/lib/useDocumentTitle'
import type { eventsLoader } from '../api/events'
import About from '../components/About'
import EventFilters from '../components/EventFilters'
import EventGrid from '../components/EventGrid'
import Hero from '../components/Hero'
import PlacesToVisit from '../components/PlacesToVisit'
import ProvinceExplorer from '../components/ProvinceExplorer'
import TopicPicker from '../components/TopicPicker'
import WeekAgenda from '../components/WeekAgenda'
import { agendaDay } from '../lib/agenda'
import { formatUpdatedAt } from '../lib/dates'
import {
  dateOptions,
  filterEvents,
  readFilters,
  writeFilters,
  type Filters,
} from '../lib/filters'
import { nextDate, sortDate } from '../lib/schedule'

function HomePage() {
  useDocumentTitle('Entrea: qué hacer gratis en Argentina')

  const events = useLoaderData<typeof eventsLoader>()
  const [params, setParams] = useSearchParams()
  const resultsRef = useRef<HTMLElement>(null)
  const { hash } = useLocation()
  const initialHash = useRef(hash)

  // Al abrir un enlace a una sección, el router la busca antes de que lleguen
  // los eventos y no la encuentra. Al volver atrás, manda la posición guardada.
  useLayoutEffect(() => {
    if (!initialHash.current) return
    document.getElementById(initialHash.current.slice(1))?.scrollIntoView()
  }, [])

  const { day, options, upcoming, lastUpdate } = useMemo(() => {
    const day = agendaDay()
    return {
      day,
      options: dateOptions(day),
      upcoming: events.filter((event) => nextDate(event, day.today)).sort(
        (a, b) =>
          sortDate(a, day.today).localeCompare(sortDate(b, day.today)),
      ),
      lastUpdate: events.map((event) => event.updatedAt).sort().at(-1),
    }
  }, [events])

  const filters = readFilters(params, options)
  const matches = filterEvents(upcoming, filters, options, day.today)

  const changeFilters = (changes: Partial<Filters>) =>
    setParams(writeFilters({ ...filters, ...changes }), {
      preventScrollReset: true,
    })

  const showResults = (changes: Partial<Filters>) => {
    changeFilters(changes)
    resultsRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  const clearFilters = () =>
    changeFilters({ query: '', date: null, category: null, province: null })

  return (
    <div className="flex flex-col gap-16 sm:gap-20 lg:gap-28">
      <Hero
        query={filters.query}
        province={filters.province}
        onSearch={showResults}
        onProvinceChange={(province) => changeFilters({ province })}
      />

      <section
        ref={resultsRef}
        id="actividades"
        className="flex flex-col gap-8 sm:gap-10 scroll-mt-28"
      >
        <div className="flex flex-col gap-6 sm:gap-8">
          <h2 className="section-title">Próximas actividades</h2>
          {lastUpdate && (
            <p className="text-base sm:text-lg">{formatUpdatedAt(lastUpdate)}</p>
          )}
          <EventFilters
            filters={filters}
            dateOptions={options}
            onChange={changeFilters}
            onClear={clearFilters}
          />
        </div>
        <p role="status" className="sr-only">
          {matches.length}{' '}
          {matches.length === 1 ? 'actividad' : 'actividades'}
        </p>
        {matches.length > 0 ? (
          <EventGrid
            key={params.toString()}
            matches={matches}
            today={day.today}
          />
        ) : (
          <div className="p-8 sm:p-12 text-center flex flex-col items-center gap-4 bg-sheet">
            <p className="font-display font-bold text-lg sm:text-xl max-w-md">
              No hay nada cargado con esos filtros
            </p>
            <p className="text-base max-w-md">
              Probá con otra fecha o con otra provincia.
            </p>
            <button
              type="button"
              onClick={clearFilters}
              className="button bg-crimson"
            >
              Ver toda Argentina
            </button>
          </div>
        )}
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
        <TopicPicker onPick={(category) => showResults({ category })} />
        <PlacesToVisit onPick={(province) => showResults({ province })} />
      </div>

      <WeekAgenda events={upcoming} day={day} />
      <ProvinceExplorer
        events={upcoming}
        today={day.today}
        onPick={(province) => showResults({ province })}
      />
      <About />
    </div>
  )
}

export default HomePage
