import type { DateString, EventItem } from '../types'
import {
  addDays,
  capitalize,
  dayNumber,
  daysBetween,
  formatDay,
  formatRange,
  monthName,
  weekday,
  weekdayName,
} from './dates'

export const lastDay = (event: EventItem): DateString =>
  event.dates?.at(-1) ?? event.endsOn ?? event.startsOn

export function occursOn(event: EventItem, date: DateString): boolean {
  if (event.skippedDates?.includes(date)) return false
  if (event.dates) return event.dates.includes(date)

  return (
    event.startsOn <= date &&
    date <= lastDay(event) &&
    (!event.weekdays || event.weekdays.includes(weekday(date)))
  )
}

/** Primera fecha del evento desde `from` (y hasta `to`, si se indica). */
export function nextDate(
  event: EventItem,
  from: DateString,
  to?: DateString,
): DateString | null {
  const last = lastDay(event)
  const limit = to && to < last ? to : last

  for (
    let date = event.startsOn > from ? event.startsOn : from;
    date <= limit;
    date = addDays(date, 1)
  ) {
    if (occursOn(event, date)) return date
  }

  return null
}

/** Muestras, colonias y talleres que duran semanas y no son "de un día". */
export function isLongRunning(event: EventItem): boolean {
  return (
    !event.dates &&
    event.weekdays?.length !== 1 &&
    daysBetween(event.startsOn, lastDay(event)) > 10
  )
}

export const isOngoing = (event: EventItem, today: DateString) =>
  isLongRunning(event) && event.startsOn < today

/** Lo que ya empezó y dura semanas se ordena por cuándo termina. */
export const sortDate = (event: EventItem, today: DateString): DateString =>
  isOngoing(event, today)
    ? lastDay(event)
    : (nextDate(event, today) ?? lastDay(event))

const pluralWeekday = (day: number) => {
  const name = weekdayName(day)
  return name.endsWith('s') ? name : `${name}s`
}

export function describeWhen(event: EventItem, today: DateString): string {
  const { dates, startsOn, endsOn, weekdays } = event

  if (dates && dates.length > 2) {
    return `${dates.length} fechas, hasta el ${formatDay(lastDay(event))}`
  }
  if (dates) {
    const days = dates.map(
      (date) => `${weekdayName(weekday(date))} ${dayNumber(date)}`,
    )
    return `${capitalize(days.join(' y '))} de ${monthName(lastDay(event))}`
  }
  if (!endsOn) {
    return capitalize(`${weekdayName(weekday(startsOn))} ${formatDay(startsOn)}`)
  }

  const [onlyWeekday] = weekdays ?? []
  if (weekdays?.length === 1 && onlyWeekday !== undefined) {
    return `Todos los ${pluralWeekday(onlyWeekday)} hasta el ${formatDay(endsOn)}`
  }
  if (startsOn < today) return `Hasta el ${formatDay(endsOn)}`
  if (addDays(startsOn, 1) === endsOn && startsOn.slice(0, 7) === endsOn.slice(0, 7)) {
    return `${dayNumber(startsOn)} y ${formatDay(endsOn)}`
  }
  return formatRange(startsOn, endsOn)
}

/** "30 de enero, 6 y 13 de febrero" */
export function listDates(dates: DateString[]): string {
  const months = [...new Set(dates.map((date) => date.slice(0, 7)))]
  const groups = months.map((month) => {
    const inMonth = dates.filter((date) => date.startsWith(month))
    return `${joinWords(inMonth.map((date) => String(dayNumber(date))))} de ${monthName(`${month}-01`)}`
  })
  return groups.join(', ')
}

const joinWords = (words: string[]) =>
  [words.slice(0, -1).join(', '), words.at(-1)].filter(Boolean).join(' y ')

export const describePlace = (event: EventItem) =>
  event.city === event.province
    ? event.city
    : `${event.city}, ${event.province}`
