import { useSyncExternalStore } from 'react'

// Sesión simulada para probar las pantallas: no guarda ni envía nada, y se
// borra al recargar. Al conectar Supabase Auth se reemplaza solo este archivo.

export type Session = { name: string; email: string }

type Result = { ok: true } | { ok: false; message: string }

/** Correo que muestra el error de datos incorrectos en el prototipo. */
export const DEMO_ERROR_EMAIL = 'error@ejemplo.com'

let session: Session | null = null
const listeners = new Set<() => void>()

function setSession(next: Session | null) {
  session = next
  listeners.forEach((listener) => listener())
}

const wait = () => new Promise((resolve) => setTimeout(resolve, 500))

export const useSession = () =>
  useSyncExternalStore(
    (listener) => {
      listeners.add(listener)
      return () => listeners.delete(listener)
    },
    () => session,
  )

export async function signIn(email: string): Promise<Result> {
  await wait()
  if (email === DEMO_ERROR_EMAIL) {
    return { ok: false, message: 'El correo o la contraseña no coinciden.' }
  }
  setSession({ name: 'Persona de prueba', email })
  return { ok: true }
}

export async function signUp(): Promise<Result> {
  await wait()
  return { ok: true }
}

/** Reemplaza al enlace que va a llegar por correo. */
export const confirmEmail = (data: Session) => setSession(data)

export async function requestPasswordReset(): Promise<Result> {
  await wait()
  return { ok: true }
}

export async function changePassword(): Promise<Result> {
  await wait()
  return { ok: true }
}

export async function updateName(name: string): Promise<Result> {
  await wait()
  if (session) setSession({ ...session, name })
  return { ok: true }
}

export const signOut = () => setSession(null)
