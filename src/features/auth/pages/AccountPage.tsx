import { useState } from 'react'
import { Navigate } from 'react-router'
import { z } from 'zod'
import { useDocumentTitle } from '../../../shared/lib/useDocumentTitle'
import AuthScreen from '../components/AuthScreen'
import FormStatus from '../components/FormStatus'
import { SECONDARY_LINK } from '../components/links'
import TextField from '../components/TextField'
import { useAuthForm } from '../components/useAuthForm'
import { nameField } from '../lib/fields'
import { signOut, updateName, useSession } from '../session'

const schema = z.object({ name: nameField })

function AccountPage() {
  useDocumentTitle('Mi cuenta | Entrea')

  const session = useSession()
  const [arrivedSignedIn] = useState(session !== null)
  const [saved, setSaved] = useState(false)
  const { errors, formError, pending, onSubmit } = useAuthForm(
    schema,
    async ({ name }) => {
      setSaved(false)
      const result = await updateName(name)
      if (result.ok) setSaved(true)
      return result
    },
  )

  if (!session) {
    // Al cerrar sesión va al inicio; si nunca entró, a iniciar sesión.
    return arrivedSignedIn ? (
      <Navigate to="/" replace />
    ) : (
      <Navigate to="/login" replace state={{ from: '/account' }} />
    )
  }

  return (
    <AuthScreen
      title="Mi cuenta"
      description={`Entraste con ${session.email}.`}
      color="bg-cobalt text-sheet"
    >
      <form noValidate onSubmit={onSubmit} className="flex flex-col gap-5">
        <FormStatus error={formError} />
        <TextField label="Nombre" name="name" autoComplete="name" defaultValue={session.name} onChange={() => setSaved(false)} error={errors.name} />
        <button type="submit" disabled={pending} className="button bg-crimson">
          {pending ? 'Guardando' : 'Guardar nombre'}
        </button>
        <p role="status" className="font-semibold empty:hidden">
          {saved && 'Guardamos tu nombre.'}
        </p>
      </form>
      <div>
        <button type="button" onClick={signOut} className={SECONDARY_LINK}>
          Cerrar sesión
        </button>
      </div>
    </AuthScreen>
  )
}

export default AccountPage
