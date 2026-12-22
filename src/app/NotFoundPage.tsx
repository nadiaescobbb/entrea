import { Link } from 'react-router'

function NotFoundPage() {
  return (
    <section className="min-h-screen flex flex-col items-center justify-center gap-4 p-6 text-center">
      <h1 className="text-2xl font-semibold">No encontramos esta página</h1>
      <Link to="/" className="underline">
        Volver al inicio
      </Link>
    </section>
  )
}

export default NotFoundPage
