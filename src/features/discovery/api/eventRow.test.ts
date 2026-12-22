import { describe, expect, it } from 'vitest'
import { EVENT_COLUMNS, parseEventRows } from './eventRow'

const row = {
  slug: 'feria-de-prueba',
  title: 'Feria de prueba',
  category: 'Ferias y diseño',
  summary: null,
  city: 'Cosquín',
  province: 'Córdoba',
  venue: null,
  address: null,
  starts_on: '2027-01-09',
  ends_on: null,
  dates: null,
  weekdays: null,
  skipped_dates: null,
  starts_at: null,
  hours: null,
  note: null,
  reviewed_at: '2026-12-22T00:21:00+00:00',
}

describe('parseEventRows', () => {
  it('convierte la revisión a la hora de Argentina', () => {
    expect(parseEventRows([row])[0]?.updatedAt).toBe('2026-12-21 21:21')
  })

  it('deja sin valor lo que la base no tiene', () => {
    const [event] = parseEventRows([row])
    expect(event?.venue).toBeUndefined()
    expect(event?.dates).toBeUndefined()
  })

  it('ordena las fechas sueltas y recorta los segundos', () => {
    const [event] = parseEventRows([
      { ...row, dates: ['2027-01-16', '2027-01-09'], starts_at: '21:30:00' },
    ])
    expect(event?.dates).toEqual(['2027-01-09', '2027-01-16'])
    expect(event?.time).toBe('21:30')
  })

  it.each([{ category: 'Otra' }, { province: 'Otra' }, { starts_on: '9/1' }])(
    'rechaza datos inválidos: %o',
    (change) => {
      expect(() => parseEventRows([{ ...row, ...change }])).toThrow()
    },
  )

  it('pide a la base todas las columnas que usa', () => {
    expect(EVENT_COLUMNS.split(', ').sort()).toEqual(Object.keys(row).sort())
  })
})
