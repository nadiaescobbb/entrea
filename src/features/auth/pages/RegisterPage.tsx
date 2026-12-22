import { Link, Navigate, useNavigate } from 'react-router'
import { z } from 'zod'
import { useDocumentTitle } from '../../../shared/lib/useDocumentTitle'
import AuthScreen from '../components/AuthScreen'
import FormStatus from '../components/FormStatus'
import { SECONDARY_LINK } from '../components/links'
import TextField from '../components/TextField'
import { useAuthForm } from '../components/useAuthForm'
import { emailField, nameField, newPasswordField } from '../lib/fields'
import { useReturnTo } from '../lib/useReturnTo'
import { signUp, useSession } from '../session'

const schema = z.object({
  name: nameField,
  email: emailField,
  password: newPasswordField,
})

function RegisterPage() {
  useDocumentTitle('Crear cuenta | Entrea')

  const session = useSession()
  const from = useReturnTo()
  const navigate = useNavigate()
  const { errors, formError, pending, onSubmit } = useAuthForm(
    schema,
    async ({ name, email }) => {
      const result = await signUp()
      if (result.ok) await navigate('/verify-email', { state: { name, email, from } })
      return result
    },
  )

  if (session) return <Navigate to={from} replace />

  return (
    <AuthScreen
      title="Crear cuenta"
      description="Es gratis. La cuenta sirve para inscribirte y para publicar actividades. Para mirar la agenda no hace falta."
      color="bg-crimson text-sheet"
    >
      <form noValidate onSubmit={onSubmit} className="flex flex-col gap-5">
        <FormStatus error={formError} />
        <TextField label="Nombre" name="name" autoComplete="name" error={errors.name} />
        <TextField label="Correo" name="email" type="email" autoComplete="email" error={errors.email} />
        <TextField label="Contraseña" name="password" type="password" autoComplete="new-password" hint="Al menos 8 caracteres." error={errors.password} />
        <button type="submit" disabled={pending} className="button bg-crimson">
          {pending ? 'Creando la cuenta' : 'Crear cuenta'}
        </button>
      </form>
      <div>
        <Link to="/login" state={{ from }} className={SECONDARY_LINK}>
          Ya tengo una cuenta
        </Link>
      </div>
    </AuthScreen>
  )
}

export default RegisterPage
