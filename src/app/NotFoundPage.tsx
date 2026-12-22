import { Link } from 'react-router'
import { useDocumentTitle } from '../shared/lib/useDocumentTitle'

function NotFoundPage() {
  useDocumentTitle('Página no encontrada | Entrea')

  return (
    <section className="bg-sheet p-6 sm:p-12 flex flex-col items-start gap-6">
      <h1 className="section-title">No encontramos esta página</h1>
      <p className="text-lg">Puede que la actividad ya no esté o que el enlace tenga un error.</p>
      <Link to="/" className="button bg-crimson">
        Volver al inicio
      </Link>
    </section>
  )
}

export default NotFoundPage
