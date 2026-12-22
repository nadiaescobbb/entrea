import type { DateString } from '../types'
import { argentinaToday } from './dates'

/** Los eventos cargados empiezan este día. Antes, la agenda se muestra desde acá. */
export const AGENDA_START: DateString = '2027-01-01'

export type AgendaDay = {
  /** Día desde el que se muestran eventos. */
  today: DateString
  /** false mientras no haya llegado AGENDA_START. */
  started: boolean
}

export function agendaDay(now?: Date): AgendaDay {
  const realToday = argentinaToday(now)
  const started = realToday >= AGENDA_START

  return { today: started ? realToday : AGENDA_START, started }
}
