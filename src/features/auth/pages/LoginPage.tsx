import { Link, Navigate } from 'react-router'
import { z } from 'zod'
import { useDocumentTitle } from '../../../shared/lib/useDocumentTitle'
import AuthScreen from '../components/AuthScreen'
import FormStatus from '../components/FormStatus'
import { SECONDARY_LINK } from '../components/links'
import TextField from '../components/TextField'
import { useAuthForm } from '../components/useAuthForm'
import { currentPasswordField, emailField } from '../lib/fields'
import { useReturnTo } from '../lib/useReturnTo'
import { DEMO_ERROR_EMAIL, signIn, useSession } from '../session'

const schema = z.object({ email: emailField, password: currentPasswordField })

function LoginPage() {
  useDocumentTitle('Iniciar sesión | Entrea')

  const session = useSession()
  const from = useReturnTo()
  const { errors, formError, pending, onSubmit } = useAuthForm(
    schema,
    ({ email }) => signIn(email),
  )

  if (session) return <Navigate to={from} replace />

  return (
    <AuthScreen
      title="Iniciar sesión"
      description="Entrá con el correo que usaste para crear tu cuenta."
      color="bg-cobalt text-sheet"
      demo={
        <p>
          Con cualquier correo y contraseña entrás. Para ver el error, usá{' '}
          {DEMO_ERROR_EMAIL}.
        </p>
      }
    >
      <form noValidate onSubmit={onSubmit} className="flex flex-col gap-5">
        <FormStatus error={formError} />
        <TextField label="Correo" name="email" type="email" autoComplete="email" error={errors.email} />
        <TextField label="Contraseña" name="password" type="password" autoComplete="current-password" error={errors.password} />
        <button type="submit" disabled={pending} className="button bg-crimson">
          {pending ? 'Entrando' : 'Iniciar sesión'}
        </button>
      </form>
      <div className="flex flex-wrap gap-2">
        <Link to="/forgot-password" className={SECONDARY_LINK}>
          Olvidé mi contraseña
        </Link>
        <Link to="/register" state={{ from }} className={SECONDARY_LINK}>
          Crear cuenta
        </Link>
      </div>
    </AuthScreen>
  )
}

export default LoginPage
