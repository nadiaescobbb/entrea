type FormStatusProps = {
  error: string | null
}

/** Error de todo el formulario. Sin error no ocupa lugar. */
function FormStatus({ error }: FormStatusProps) {
  return (
    <div role="alert" className="empty:hidden">
      {error && (
        <p className="bg-crimson text-sheet px-4 py-3 font-semibold">{error}</p>
      )}
    </div>
  )
}

export default FormStatus
