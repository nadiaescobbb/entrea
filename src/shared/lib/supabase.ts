import { createClient, type SupabaseClient } from '@supabase/supabase-js'
import { envResult } from './env'

let client: SupabaseClient | undefined

// El cliente se crea recién cuando alguien lo pide. Así, una configuración
// incompleta muestra la pantalla de error en lugar de romper la app al importar.
export function getSupabase(): SupabaseClient {
  if (!envResult.ok) {
    throw new Error('La configuración de Supabase está incompleta')
  }

  client ??= createClient(
    envResult.env.VITE_SUPABASE_URL,
    envResult.env.VITE_SUPABASE_PUBLISHABLE_KEY,
  )

  return client
}
