import { Outlet } from 'react-router'

function PublicLayout() {
  return (
    <div className="min-h-screen flex flex-col">
      <header>
        {/* Navegación pública */}
      </header>

      <main className="flex-1">
        <Outlet />
      </main>

      <footer>
        {/* Información general de Entrea */}
      </footer>
    </div>
  )
}

export default PublicLayout