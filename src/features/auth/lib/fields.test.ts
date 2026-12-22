import { describe, expect, it } from 'vitest'
import { emailField, nameField, newPasswordField } from './fields'

const message = (result: { error?: { issues: { message: string }[] } }) =>
  result.error?.issues[0]?.message

describe('campos de las cuentas', () => {
  it('saca los espacios de los costados', () => {
    expect(nameField.parse('  Ana  ')).toBe('Ana')
    expect(emailField.parse(' ana@ejemplo.com ')).toBe('ana@ejemplo.com')
  })

  it('distingue un campo vacío de un correo mal escrito', () => {
    expect(message(emailField.safeParse(' '))).toBe('Escribí tu correo.')
    expect(message(emailField.safeParse('ana@'))).toMatch('Revisá el correo')
  })

  it('pide 8 caracteres y no toca los espacios de la contraseña', () => {
    expect(newPasswordField.safeParse('1234567').success).toBe(false)
    expect(newPasswordField.parse(' 1234567')).toBe(' 1234567')
  })
})
