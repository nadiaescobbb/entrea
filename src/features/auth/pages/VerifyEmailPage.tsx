import { Link, Navigate, useLocation } from 'react-router'
import { useDocumentTitle } from '../../../shared/lib/useDocumentTitle'
import AuthScreen from '../components/AuthScreen'
import { SECONDARY_LINK } from '../components/links'
import { useReturnTo } from '../lib/useReturnTo'
import { confirmEmail, useSession, type Session } from '../session'

function VerifyEmailPage() {
  useDocumentTitle('Revisá tu correo | Entrea')

  const session = useSession()
  const from = useReturnTo()
  const data = useLocation().state as Partial<Session> | null

  if (session) return <Navigate to={from} replace />
  if (!data?.email) return <Navigate to="/register" replace />

  const { name = '', email } = data

  return (
    <AuthScreen
      title="Revisá tu correo"
      description={
        <>
          Te mandamos un enlace a <strong>{email}</strong>. Abrilo para activar
          la cuenta.
        </>
      }
      color="bg-sand"
      demo={
        <button
          type="button"
          onClick={() => confirmEmail({ name, email })}
          className="min-h-[48px] px-[18px] bg-sheet font-semibold hover:bg-charcoal hover:text-sheet"
        >
          Simular que abrí el enlace
        </button>
      }
    >
      <h2 className="font-display font-black text-[26px] leading-tight">
        ¿No te llegó?
      </h2>
      <ul className="list-disc pl-5 flex flex-col gap-2 text-[17px]">
        <li>Fijate en la carpeta de correo no deseado.</li>
        <li>Revisá que el correo esté bien escrito.</li>
        <li>Si ya tenías una cuenta con ese correo, iniciá sesión.</li>
      </ul>
      <div className="flex flex-wrap gap-2">
        <Link to="/register" state={{ from }} className={SECONDARY_LINK}>
          Cambiar el correo
        </Link>
        <Link to="/login" state={{ from }} className={SECONDARY_LINK}>
          Iniciar sesión
        </Link>
      </div>
    </AuthScreen>
  )
}

export default VerifyEmailPage
