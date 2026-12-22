export const CATEGORIES = [
  'Música',
  'Cine y teatro',
  'Talleres',
  'Ferias y diseño',
  'Aire libre',
  'Ciencia y charlas',
  'Fiestas populares',
  'Muestras',
] as const

export type Category = (typeof CATEGORIES)[number]

export const PROVINCES = [
  'Buenos Aires',
  'CABA',
  'Catamarca',
  'Chaco',
  'Chubut',
  'Córdoba',
  'Corrientes',
  'Entre Ríos',
  'Formosa',
  'Jujuy',
  'La Pampa',
  'La Rioja',
  'Mendoza',
  'Misiones',
  'Neuquén',
  'Río Negro',
  'Salta',
  'San Juan',
  'San Luis',
  'Santa Cruz',
  'Santa Fe',
  'Santiago del Estero',
  'Tierra del Fuego',
  'Tucumán',
] as const

export type Province = (typeof PROVINCES)[number]

/** Fecha sin hora, en formato AAAA-MM-DD. */
export type DateString = string

export type EventItem = {
  slug: string
  title: string
  category: Category
  city: string
  province: Province
  startsOn: DateString
  /** Último día, si dura más de uno. */
  endsOn?: DateString
  /** Fechas sueltas, cuando no son corridas. */
  dates?: DateString[]
  /** Días de la semana en que ocurre (0 = domingo). */
  weekdays?: number[]
  /** Días del período en que no se hace. */
  skippedDates?: DateString[]
  /** Hora de inicio, HH:MM. */
  time?: string
  /** Horarios completos, cuando la hora de inicio no alcanza. */
  hours?: string
  venue?: string
  address?: string
  /** Aclaración sobre la entrada o la inscripción. */
  note?: string
  summary?: string
  /** Última revisión de los datos, AAAA-MM-DD HH:MM, hora de Argentina. */
  updatedAt: string
}
