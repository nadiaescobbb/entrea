import { useId, useState, type ComponentProps } from 'react'

type TextFieldProps = Omit<ComponentProps<'input'>, 'id' | 'className'> & {
  label: string
  name: string
  hint?: string
  error?: string
}

function TextField({ label, hint, error, type, ...input }: TextFieldProps) {
  const id = useId()
  const [visible, setVisible] = useState(false)
  const isPassword = type === 'password'
  const message = error ?? hint

  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="font-semibold">
        {label}
      </label>
      <div className="flex bg-canvas">
        <input
          {...input}
          id={id}
          type={isPassword && visible ? 'text' : type}
          aria-invalid={error ? true : undefined}
          aria-describedby={message ? `${id}-message` : undefined}
          className="field flex-1 min-w-0 min-h-[52px] px-4 text-base bg-canvas"
        />
        {isPassword && (
          <button
            type="button"
            aria-label={visible ? 'Ocultar contraseña' : 'Mostrar contraseña'}
            onClick={() => setVisible((value) => !value)}
            className="px-4 text-[15px] font-semibold hover:bg-cutout"
          >
            {visible ? 'Ocultar' : 'Mostrar'}
          </button>
        )}
      </div>
      {message && (
        <p
          id={`${id}-message`}
          className={`text-[15px] ${error ? 'text-crimson font-semibold' : ''}`}
        >
          {message}
        </p>
      )}
    </div>
  )
}

export default TextField
