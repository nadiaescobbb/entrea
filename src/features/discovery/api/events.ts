import { queryOptions } from '@tanstack/react-query'
import { queryClient } from '../../../shared/lib/queryClient'
import { getSupabase } from '../../../shared/lib/supabase'
import type { EventItem } from '../types'
import { EVENT_COLUMNS, parseEventRows } from './eventRow'

async function fetchEvents(): Promise<EventItem[]> {
  // Los permisos de la base ya dejan afuera borradores y cancelados.
  const { data, error } = await getSupabase()
    .from('events')
    .select(EVENT_COLUMNS)
    .order('starts_on')
    .order('slug')

  if (error) throw error
  return parseEventRows(data)
}

const eventsQuery = queryOptions({
  queryKey: ['events'],
  queryFn: fetchEvents,
  staleTime: 5 * 60 * 1000,
  // El cliente de Supabase ya reintenta cuando falla la red.
  retry: false,
})

/**
 * Carga los eventos antes de mostrar la página. Si ya están, los usa y los
 * renueva por detrás cuando tienen más de cinco minutos.
 */
export const eventsLoader = () =>
  queryClient.ensureQueryData({ ...eventsQuery, revalidateIfStale: true })
