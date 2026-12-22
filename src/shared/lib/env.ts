import { z } from 'zod'

const envSchema = z.object({
  VITE_SUPABASE_URL: z.url({ error: 'VITE_SUPABASE_URL debe ser una URL válida' }),
  VITE_SUPABASE_PUBLISHABLE_KEY: z
    .string({ error: 'Falta VITE_SUPABASE_PUBLISHABLE_KEY' })
    .min(1, { error: 'Falta VITE_SUPABASE_PUBLISHABLE_KEY' }),
})

export type Env = z.infer<typeof envSchema>

export type EnvResult =
  | { ok: true; env: Env }
  | { ok: false; problems: string[] }

export function parseEnv(source: Record<string, unknown>): EnvResult {
  const result = envSchema.safeParse(source)

  if (result.success) {
    return { ok: true, env: result.data }
  }

  return {
    ok: false,
    problems: result.error.issues.map((issue) => issue.message),
  }
}

export const envResult = parseEnv(import.meta.env)
