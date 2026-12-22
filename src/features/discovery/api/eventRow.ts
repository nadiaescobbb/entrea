import { z } from 'zod'
import { toArgentinaDateTime } from '../lib/dates'
import { CATEGORIES, PROVINCES, type EventItem } from '../types'

/** Columnas que se piden a la base. */
export const EVENT_COLUMNS =
  'slug, title, category, summary, city, province, venue, address, starts_on, ends_on, dates, weekdays, skipped_dates, starts_at, hours, note, reviewed_at'

const optional = <T extends z.ZodType>(schema: T) =>
  schema.nullable().transform((value) => value ?? undefined)

const eventRowSchema = z
  .object({
    slug: z.string(),
    title: z.string(),
    category: z.enum(CATEGORIES),
    summary: optional(z.string()),
    city: z.string(),
    province: z.enum(PROVINCES),
    venue: optional(z.string()),
    address: optional(z.string()),
    starts_on: z.iso.date(),
    ends_on: optional(z.iso.date()),
    dates: optional(z.array(z.iso.date())),
    weekdays: optional(z.array(z.number().int().min(0).max(6))),
    skipped_dates: optional(z.array(z.iso.date())),
    starts_at: optional(z.string()),
    hours: optional(z.string()),
    note: optional(z.string()),
    reviewed_at: z.iso.datetime({ offset: true }),
  })
  .transform(
    (row): EventItem => ({
      slug: row.slug,
      title: row.title,
      category: row.category,
      city: row.city,
      province: row.province,
      startsOn: row.starts_on,
      endsOn: row.ends_on,
      dates: row.dates?.slice().sort(),
      weekdays: row.weekdays,
      skippedDates: row.skipped_dates,
      // La base devuelve HH:MM:SS.
      time: row.starts_at?.slice(0, 5),
      hours: row.hours,
      venue: row.venue,
      address: row.address,
      note: row.note,
      summary: row.summary,
      updatedAt: toArgentinaDateTime(row.reviewed_at),
    }),
  )

export const parseEventRows = (rows: unknown): EventItem[] =>
  z.array(eventRowSchema).parse(rows)
