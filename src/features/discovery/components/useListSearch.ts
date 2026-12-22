import { useLocation } from 'react-router'

/**
 * Filtros de la home desde los que se abrió una actividad. Viajan en el estado
 * de la navegación para que "Volver" lleve a la misma lista.
 */
export function useListSearch(): string {
  const { pathname, search, state } = useLocation()
  if (pathname === '/') return search

  const from: unknown = (state as { listSearch?: unknown } | null)?.listSearch
  return typeof from === 'string' ? from : ''
}
