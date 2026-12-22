import { useLocation } from 'react-router'

/** Página desde la que se entró a la cuenta, para volver después. */
export function useReturnTo(): string {
  const { state } = useLocation()
  const from: unknown = (state as { from?: unknown } | null)?.from
  return typeof from === 'string' ? from : '/'
}
