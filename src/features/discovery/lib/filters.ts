import {
  CATEGORIES,
  PROVINCES,
  type Category,
  type DateString,
  type EventItem,
  type Province,
} from '../types'
import type { AgendaDay } from './agenda'
import { addDays, weekday } from './dates'
import { isOngoing, lastDay, nextDate } from './schedule'

export type DateFilter =
  | 'hoy'
  | 'manana'
  | 'finde'
  | 'semana'
  | 'enero'
  | 'febrero'
  | 'desde-marzo'

export type SortOrder = 'fecha' | 'provincia'

export type Filters = {
  query: string
  date: DateFilter | null
  category: Category | null
  province: Province | null
  sort: SortOrder
}

export type DateOption = {
  value: DateFilter
  label: string
  from: DateString
  to: DateString
}

export type EventMatch = {
  event: EventItem
  /** Fecha que se destaca: la próxima dentro del filtro, o la de cierre. */
  date: DateString
  ongoing: boolean
}

export function dateOptions({ today, started }: AgendaDay): DateOption[] {
  const isSunday = weekday(today) === 0
  const saturday = isSunday ? today : addDays(today, 6 - weekday(today))
  const tomorrow = addDays(today, 1)

  // Antes de que arranque la agenda, "hoy" y "mañana" no tienen sentido.
  const relative: DateOption[] = started
    ? [
        { value: 'hoy', label: 'Hoy', from: today, to: today },
        { value: 'manana', label: 'Mañana', from: tomorrow, to: tomorrow },
        {
          value: 'finde',
          label: 'Este finde',
          from: saturday,
          to: isSunday ? today : addDays(saturday, 1),
        },
      ]
    : []

  const options: DateOption[] = [
    ...relative,
    {
      value: 'semana',
      label: started ? 'Próximos 7 días' : 'Primera semana de enero',
      from: today,
      to: addDays(today, 6),
    },
    { value: 'enero', label: 'Enero', from: '2027-01-01', to: '2027-01-31' },
    { value: 'febrero', label: 'Febrero', from: '2027-02-01', to: '2027-02-28' },
    {
      value: 'desde-marzo',
      label: 'Desde marzo',
      from: '2027-03-01',
      to: '2027-12-31',
    },
  ]

  return options.filter((option) => option.to >= today)
}

const findIn = <T extends string>(options: readonly T[], value: string | null) =>
  options.find((option) => option === value) ?? null

/** Lee los filtros de la dirección. Lo que no se reconoce se ignora. */
export function readFilters(
  params: URLSearchParams,
  options: DateOption[],
): Filters {
  return {
    query: params.get('buscar')?.trim() ?? '',
    date: findIn(
      options.map((option) => option.value),
      params.get('fecha'),
    ),
    category: findIn(CATEGORIES, params.get('tema')),
    province: findIn(PROVINCES, params.get('provincia')),
    sort: params.get('orden') === 'provincia' ? 'provincia' : 'fecha',
  }
}

export function writeFilters(filters: Filters): URLSearchParams {
  const params = new URLSearchParams()
  if (filters.query) params.set('buscar', filters.query)
  if (filters.date) params.set('fecha', filters.date)
  if (filters.category) params.set('tema', filters.category)
  if (filters.province) params.set('provincia', filters.province)
  if (filters.sort !== 'fecha') params.set('orden', filters.sort)
  return params
}

/** Sin tildes ni mayúsculas, para que "cordoba" encuentre "Córdoba". */
const normalize = (text: string) =>
  text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()

function matchesQuery(event: EventItem, query: string): boolean {
  const text = normalize(
    [
      event.title,
      event.city,
      event.province,
      event.category,
      event.venue,
      event.summary,
    ].join(' '),
  )
  return normalize(query)
    .split(/\s+/)
    .every((word) => text.includes(word))
}

/** Otras actividades: primero de la misma provincia, después del mismo tema. */
export function relatedEvents(
  event: EventItem,
  events: EventItem[],
  today: DateString,
  limit: number,
): EventMatch[] {
  const score = (other: EventItem) =>
    (other.province === event.province ? 2 : 0) +
    (other.category === event.category ? 1 : 0)

  return events
    .flatMap((other) => {
      const match = other.slug !== event.slug && toMatch(other, today)
      return match ? [match] : []
    })
    .sort(
      (a, b) =>
        score(b.event) - score(a.event) || a.date.localeCompare(b.date),
    )
    .slice(0, limit)
}

function toMatch(
  event: EventItem,
  today: DateString,
  from = today,
  to?: DateString,
): EventMatch | null {
  const next = nextDate(event, from, to)
  if (!next) return null

  const ongoing = isOngoing(event, today)
  return { event, ongoing, date: ongoing ? lastDay(event) : next }
}

export function filterEvents(
  events: EventItem[],
  filters: Filters,
  options: DateOption[],
  today: DateString,
): EventMatch[] {
  const range = options.find((option) => option.value === filters.date)
  const from = range && range.from > today ? range.from : today

  return events
    .flatMap((event) => {
      if (filters.category && event.category !== filters.category) return []
      if (filters.province && event.province !== filters.province) return []
      if (!matchesQuery(event, filters.query)) return []

      const match = toMatch(event, today, from, range?.to)
      return match ? [match] : []
    })
    .sort(
      (a, b) =>
        (filters.sort === 'provincia'
          ? a.event.province.localeCompare(b.event.province, 'es')
          : 0) || a.date.localeCompare(b.date),
    )
}
