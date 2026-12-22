import { useState } from 'react'
import { Link } from 'react-router'
import { z } from 'zod'
import { useDocumentTitle } from '../../../shared/lib/useDocumentTitle'
import AuthScreen from '../components/AuthScreen'
import FormStatus from '../components/FormStatus'
import { SECONDARY_LINK } from '../components/links'
import TextField from '../components/TextField'
import { useAuthForm } from '../components/useAuthForm'
import { emailField } from '../lib/fields'
import { requestPasswordReset } from '../session'

const schema = z.object({ email: emailField })

function ForgotPasswordPage() {
  useDocumentTitle('Recuperar la contraseña | Entrea')

  const [sentTo, setSentTo] = useState<string | null>(null)
  const { errors, formError, pending, onSubmit } = useAuthForm(
    schema,
    async ({ email }) => {
      const result = await requestPasswordReset()
      if (result.ok) setSentTo(email)
      return result
    },
  )

  return (
    <AuthScreen
      title="Recuperar la contraseña"
      description="Te mandamos un enlace por correo para elegir una nueva."
      color="bg-slateink text-sheet"
      demo={
        sentTo && (
          <Link
            to="/reset-password"
            className="inline-flex items-center min-h-[48px] px-[18px] bg-sheet font-semibold hover:bg-charcoal hover:text-sheet"
          >
            Simular que abrí el enlace
          </Link>
        )
      }
    >
      {/* No dice si el correo existe, para no revelar quién tiene cuenta. */}
      <p role="status" className="text-lg wrap-anywhere empty:hidden">
        {sentTo &&
          `Si hay una cuenta con ${sentTo}, en unos minutos te llega el enlace. Fijate también en correo no deseado.`}
      </p>
      {!sentTo && (
        <form noValidate onSubmit={onSubmit} className="flex flex-col gap-5">
          <FormStatus error={formError} />
          <TextField label="Correo" name="email" type="email" autoComplete="email" error={errors.email} />
          <button type="submit" disabled={pending} className="button bg-crimson">
            {pending ? 'Enviando' : 'Enviar enlace'}
          </button>
        </form>
      )}
      <div>
        <Link to="/login" className={SECONDARY_LINK}>
          Volver a iniciar sesión
        </Link>
      </div>
    </AuthScreen>
  )
}

export default ForgotPasswordPage
