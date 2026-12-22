import { useRef, useState, type FormEvent } from 'react'
import { z } from 'zod'

type Outcome = { ok: true } | { ok: false; message: string }

/** Valida, marca los errores en cada campo y evita enviar dos veces. */
export function useAuthForm<Shape extends z.ZodRawShape>(
  schema: z.ZodObject<Shape>,
  submit: (values: z.output<z.ZodObject<Shape>>) => Promise<Outcome>,
) {
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [formError, setFormError] = useState<string | null>(null)
  const [pending, setPending] = useState(false)
  const busy = useRef(false)

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (busy.current) return

    const form = event.currentTarget
    const result = schema.safeParse(Object.fromEntries(new FormData(form)))
    setFormError(null)

    if (!result.success) {
      const found: Record<string, string> = {}
      for (const { path, message } of result.error.issues) {
        found[String(path[0])] ??= message
      }
      setErrors(found)
      const first = [...form.elements].find(
        (element) =>
          element instanceof HTMLInputElement && element.name in found,
      )
      if (first instanceof HTMLElement) first.focus()
      return
    }

    setErrors({})
    busy.current = true
    setPending(true)
    try {
      const outcome = await submit(result.data)
      if (!outcome.ok) setFormError(outcome.message)
    } catch {
      setFormError('No pudimos completar el pedido. Probá de nuevo.')
    } finally {
      busy.current = false
      setPending(false)
    }
  }

  return { errors, formError, pending, onSubmit }
}
