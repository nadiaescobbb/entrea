import { describe, expect, it } from 'vitest'
import { parseEnv } from './env'

describe('parseEnv', () => {
  it('acepta una configuración completa', () => {
    const result = parseEnv({
      VITE_SUPABASE_URL: 'https://ejemplo.supabase.co',
      VITE_SUPABASE_PUBLISHABLE_KEY: 'clave-de-prueba',
    })

    expect(result.ok).toBe(true)
  })

  it('informa cada variable que falta', () => {
    const result = parseEnv({})

    expect(result.ok).toBe(false)
    if (!result.ok) {
      expect(result.problems).toHaveLength(2)
    }
  })

  it('rechaza una URL inválida', () => {
    const result = parseEnv({
      VITE_SUPABASE_URL: 'no-es-una-url',
      VITE_SUPABASE_PUBLISHABLE_KEY: 'clave-de-prueba',
    })

    expect(result).toEqual({
      ok: false,
      problems: ['VITE_SUPABASE_URL debe ser una URL válida'],
    })
  })

  it('no acepta el nombre anterior de la clave', () => {
    const result = parseEnv({
      VITE_SUPABASE_URL: 'https://ejemplo.supabase.co',
      VITE_SUPABASE_ANON_KEY: 'clave-de-prueba',
    })

    expect(result.ok).toBe(false)
  })
})
