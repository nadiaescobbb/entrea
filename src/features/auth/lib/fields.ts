import { z } from 'zod'

const required = (message: string) => z.string().trim().min(1, message)

export const nameField = required('Escribí tu nombre.').max(
  80,
  'Usá hasta 80 caracteres.',
)

export const emailField = required('Escribí tu correo.').pipe(
  z.email('Revisá el correo: tiene que ser como nombre@ejemplo.com.'),
)

export const newPasswordField = z
  .string()
  .min(8, 'Usá al menos 8 caracteres.')

export const currentPasswordField = z.string().min(1, 'Escribí tu contraseña.')
