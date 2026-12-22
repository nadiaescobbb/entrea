import { useState } from 'react'
import { Link } from 'react-router'
import { z } from 'zod'
import { useDocumentTitle } from '../../../shared/lib/useDocumentTitle'
import AuthScreen from '../components/AuthScreen'
import FormStatus from '../components/FormStatus'
import TextField from '../components/TextField'
import { useAuthForm } from '../components/useAuthForm'
import { newPasswordField } from '../lib/fields'
import { changePassword } from '../session'

const schema = z.object({ password: newPasswordField })

function ResetPasswordPage() {
  useDocumentTitle('Elegir una contraseña nueva | Entrea')

  const [done, setDone] = useState(false)
  const { errors, formError, pending, onSubmit } = useAuthForm(
    schema,
    async () => {
      const result = await changePassword()
      if (result.ok) setDone(true)
      return result
    },
  )

  return (
    <AuthScreen
      title="Contraseña nueva"
      description="Elegí una que no uses en otro sitio."
      color="bg-slateink text-sheet"
    >
      <p role="status" className="text-lg empty:hidden">
        {done && 'Cambiaste la contraseña. Ya podés entrar con la nueva.'}
      </p>
      {done ? (
        <Link to="/login" className="button bg-crimson">
          Iniciar sesión
        </Link>
      ) : (
        <form noValidate onSubmit={onSubmit} className="flex flex-col gap-5">
          <FormStatus error={formError} />
          <TextField label="Contraseña nueva" name="password" type="password" autoComplete="new-password" hint="Al menos 8 caracteres." error={errors.password} />
          <button type="submit" disabled={pending} className="button bg-crimson">
            {pending ? 'Guardando' : 'Guardar contraseña'}
          </button>
        </form>
      )}
    </AuthScreen>
  )
}

export default ResetPasswordPage
