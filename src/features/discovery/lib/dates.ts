import type { DateString } from '../types'

const MONTHS = [
  'enero',
  'febrero',
  'marzo',
  'abril',
  'mayo',
  'junio',
  'julio',
  'agosto',
  'septiembre',
  'octubre',
  'noviembre',
  'diciembre',
]

const WEEKDAYS = [
  'domingo',
  'lunes',
  'martes',
  'miércoles',
  'jueves',
  'viernes',
  'sábado',
]

const DAY_MS = 86_400_000

const toTime = (date: DateString) => Date.parse(`${date}T00:00:00Z`)

/** Día actual en Argentina, sin importar dónde esté el dispositivo. */
export function argentinaToday(now = new Date()): DateString {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: 'America/Argentina/Buenos_Aires',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).formatToParts(now)
  const get = (type: string) => parts.find((part) => part.type === type)?.value

  return `${get('year')}-${get('month')}-${get('day')}`
}

export function addDays(date: DateString, days: number): DateString {
  return new Date(toTime(date) + days * DAY_MS).toISOString().slice(0, 10)
}

export function daysBetween(from: DateString, to: DateString): number {
  return (toTime(to) - toTime(from)) / DAY_MS
}

export const weekday = (date: DateString) => new Date(toTime(date)).getUTCDay()

export const weekdayName = (day: number) => WEEKDAYS[day] ?? ''

export const dayNumber = (date: DateString) => Number(date.slice(8, 10))

export const monthName = (date: DateString) =>
  MONTHS[Number(date.slice(5, 7)) - 1] ?? ''

export const sameMonth = (a: DateString, b: DateString) =>
  a.slice(0, 7) === b.slice(0, 7)

export const formatDay = (date: DateString) =>
  `${dayNumber(date)} de ${monthName(date)}`

export const capitalize = (text: string) =>
  text.charAt(0).toUpperCase() + text.slice(1)

export function formatRange(from: DateString, to: DateString): string {
  return sameMonth(from, to)
    ? `Del ${dayNumber(from)} al ${formatDay(to)}`
    : `Del ${formatDay(from)} al ${formatDay(to)}`
}

/** Pasa una fecha con zona horaria a AAAA-MM-DD HH:MM de Argentina (UTC-3). */
export const toArgentinaDateTime = (value: string) =>
  new Date(Date.parse(value) - 3 * 60 * 60 * 1000)
    .toISOString()
    .slice(0, 16)
    .replace('T', ' ')

/** Recibe AAAA-MM-DD HH:MM. */
export const formatUpdatedAt = (value: string) =>
  `Actualizado el ${formatDay(value.slice(0, 10))} de ${value.slice(0, 4)} a las ${value.slice(11)}`
