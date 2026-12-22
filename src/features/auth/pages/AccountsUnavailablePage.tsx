import { Link } from 'react-router'
import { useDocumentTitle } from '../../../shared/lib/useDocumentTitle'

/** Es lo que se publica mientras las cuentas no estén conectadas. */
function AccountsUnavailablePage() {
  useDocumentTitle('Cuentas | Entrea')

  return (
    <section className="bg-sheet p-6 sm:p-12 flex flex-col items-start gap-6">
      <h1 className="section-title">Cuentas</h1>
      <p className="text-lg max-w-[52ch]">
        Las cuentas todavía no están habilitadas. Para mirar las actividades no
        necesitás una.
      </p>
      <Link to={{ pathname: '/', hash: 'actividades' }} className="button bg-crimson">
        Ver actividades
      </Link>
    </section>
  )
}

export default AccountsUnavailablePage
