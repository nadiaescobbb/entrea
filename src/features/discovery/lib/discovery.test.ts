import { describe, expect, it } from 'vitest'
import type { EventItem } from '../types'
import { agendaDay } from './agenda'
import { argentinaToday, formatUpdatedAt } from './dates'
import {
  dateOptions,
  filterEvents,
  readFilters,
  relatedEvents,
  writeFilters,
  type Filters,
} from './filters'
import {
  describeWhen,
  isLongRunning,
  listDates,
  nextDate,
  occursOn,
} from './schedule'

const event = (data: Partial<EventItem> = {}): EventItem => ({
  slug: 'prueba',
  title: 'Feria de prueba',
  category: 'Ferias y diseño',
  city: 'Cosquín',
  province: 'Córdoba',
  startsOn: '2027-01-09',
  updatedAt: '2026-12-21 21:21',
  ...data,
})

const none: Filters = {
  query: '',
  date: null,
  category: null,
  province: null,
  sort: 'fecha',
}

const search = (
  events: EventItem[],
  filters: Partial<Filters> = {},
  today = '2027-01-05',
) =>
  filterEvents(
    events,
    { ...none, ...filters },
    dateOptions({ today, started: true }),
    today,
  )

describe('día de la agenda', () => {
  it('usa la hora argentina y no la del dispositivo', () => {
    expect(argentinaToday(new Date('2027-01-06T02:30:00Z'))).toBe('2027-01-05')
  })

  it('antes de enero arranca el 1 y no ofrece hoy ni mañana', () => {
    const day = agendaDay(new Date('2026-12-21T15:00:00Z'))
    expect(day).toEqual({ today: '2027-01-01', started: false })
    expect(dateOptions(day).map((option) => option.label)).toEqual([
      'Primera semana de enero',
      'Enero',
      'Febrero',
      'Desde marzo',
    ])
  })

  it('no ofrece meses que ya pasaron', () => {
    const values = dateOptions({ today: '2027-02-03', started: true }).map(
      (option) => option.value,
    )
    expect(values).not.toContain('enero')
    expect(values).toContain('febrero')
  })

  it('calcula el finde un martes, un sábado y un domingo', () => {
    const weekend = (today: string) => {
      const option = dateOptions({ today, started: true }).find(
        ({ value }) => value === 'finde',
      )
      return [option?.from, option?.to]
    }
    expect(weekend('2027-01-05')).toEqual(['2027-01-09', '2027-01-10'])
    expect(weekend('2027-01-09')).toEqual(['2027-01-09', '2027-01-10'])
    expect(weekend('2027-01-10')).toEqual(['2027-01-10', '2027-01-10'])
  })
})

describe('fechas de un evento', () => {
  it('respeta los días de la semana y los días sin actividad', () => {
    const saturdays = event({
      startsOn: '2027-01-02',
      endsOn: '2027-01-30',
      weekdays: [6],
      skippedDates: ['2027-01-09'],
    })
    expect(occursOn(saturdays, '2027-01-03')).toBe(false)
    expect(nextDate(saturdays, '2027-01-03')).toBe('2027-01-16')
    expect(nextDate(saturdays, '2027-01-31')).toBeNull()
    expect(isLongRunning(saturdays)).toBe(false)
  })

  it('no inventa fechas entre fechas sueltas', () => {
    const nights = event({
      startsOn: '2027-02-06',
      dates: ['2027-02-06', '2027-02-13'],
    })
    expect(nextDate(nights, '2027-02-07')).toBe('2027-02-13')
    expect(nextDate(nights, '2027-02-07', '2027-02-10')).toBeNull()
  })

  it.each([
    [{}, 'Sábado 9 de enero'],
    [{ endsOn: '2027-01-10' }, '9 y 10 de enero'],
    [{ endsOn: '2027-01-12' }, 'Del 9 al 12 de enero'],
    [{ endsOn: '2027-02-12' }, 'Del 9 de enero al 12 de febrero'],
    [{ startsOn: '2027-01-01', endsOn: '2027-01-12' }, 'Hasta el 12 de enero'],
    [
      { endsOn: '2027-02-27', weekdays: [6] },
      'Todos los sábados hasta el 27 de febrero',
    ],
    [
      { dates: ['2027-01-09', '2027-01-15', '2027-01-16'] },
      '3 fechas, hasta el 16 de enero',
    ],
  ])('describe cuándo es: %o', (data, text) => {
    expect(describeWhen(event(data), '2027-01-05')).toBe(text)
  })

  it.each([
    [['2027-02-06', '2027-02-07', '2027-02-13'], '6, 7 y 13 de febrero'],
    [
      ['2027-01-30', '2027-02-06', '2027-02-13'],
      '30 de enero, 6 y 13 de febrero',
    ],
  ])('enumera fechas sueltas: %o', (dates, text) => {
    expect(listDates(dates)).toBe(text)
  })

  it('muestra fecha y hora de actualización', () => {
    expect(formatUpdatedAt('2026-12-21 21:34')).toBe(
      'Actualizado el 21 de diciembre de 2026 a las 21:34',
    )
  })
})

describe('filtros', () => {
  it('busca sin tildes y en cualquier orden', () => {
    expect(search([event()], { query: 'cordoba FERIA' })).toHaveLength(1)
    expect(search([event()], { query: 'feria mendoza' })).toHaveLength(0)
  })

  it('incluye hoy en los próximos 7 días y deja afuera lo que pasó', () => {
    const events = [
      event({ slug: 'ayer', startsOn: '2027-01-04' }),
      event({ slug: 'hoy', startsOn: '2027-01-05' }),
      event({ slug: 'septimo', startsOn: '2027-01-11' }),
      event({ slug: 'octavo', startsOn: '2027-01-12' }),
    ]
    expect(search(events, { date: 'semana' }).map((m) => m.event.slug)).toEqual([
      'hoy',
      'septimo',
    ])
  })

  it('ordena lo que ya empezó por su fecha de cierre', () => {
    const events = [
      event({ slug: 'muestra', startsOn: '2027-01-01', endsOn: '2027-03-01' }),
      event({ slug: 'feria', startsOn: '2027-01-20' }),
    ]
    expect(search(events).map((m) => [m.event.slug, m.date])).toEqual([
      ['feria', '2027-01-20'],
      ['muestra', '2027-03-01'],
    ])
  })

  it('va y vuelve de la dirección, e ignora valores desconocidos', () => {
    const options = dateOptions({ today: '2027-01-05', started: true })
    const filters: Filters = {
      query: 'río',
      date: 'finde',
      category: 'Música',
      province: 'Entre Ríos',
      sort: 'provincia',
    }
    expect(readFilters(writeFilters(filters), options)).toEqual(filters)
    expect(
      readFilters(new URLSearchParams('fecha=nunca&tema=x&provincia=y'), options),
    ).toEqual(none)
  })
})

describe('otras actividades', () => {
  it('prioriza provincia y tema, y no repite ni muestra lo que pasó', () => {
    const current = event({ slug: 'actual' })
    const events = [
      current,
      event({ slug: 'pasado', startsOn: '2027-01-02' }),
      event({ slug: 'otra-provincia', province: 'Salta', startsOn: '2027-01-06' }),
      event({ slug: 'otro-tema', category: 'Música', startsOn: '2027-01-20' }),
      event({ slug: 'igual', startsOn: '2027-01-25' }),
    ]
    expect(
      relatedEvents(current, events, '2027-01-05', 2).map((m) => m.event.slug),
    ).toEqual(['igual', 'otro-tema'])
  })
})
