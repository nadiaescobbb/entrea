import { useEffect } from 'react'
import { useRevalidator, useRouteError } from 'react-router'
import { useDocumentTitle } from '../../../shared/lib/useDocumentTitle'

function EventsError() {
  useDocumentTitle('No se pudieron cargar las actividades | Entrea')

  const error = useRouteError()
  const { revalidate, state } = useRevalidator()
  const loading = state === 'loading'

  useEffect(() => {
    console.error(error)
  }, [error])

  return (
    <section className="bg-sheet p-6 sm:p-12 flex flex-col items-start gap-6">
      <h1 className="section-title">No pudimos cargar las actividades</h1>
      <p className="text-lg">Revisá tu conexión y probá de nuevo.</p>
      <button
        type="button"
        onClick={() => void revalidate()}
        disabled={loading}
        className="button bg-crimson"
      >
        {loading ? 'Cargando' : 'Probar de nuevo'}
      </button>
    </section>
  )
}

export default EventsError
