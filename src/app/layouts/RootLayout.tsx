import { Outlet, ScrollRestoration } from 'react-router'

function RootLayout() {
  return (
    <>
      <Outlet />
      {/* Vuelve arriba al cambiar de página y baja a la sección del enlace. */}
      <ScrollRestoration
        // La primera carga siempre tiene la clave 'default': sin esto, una
        // página heredaría la posición de otra abierta en la misma pestaña.
        getKey={({ key, pathname, search, hash }) =>
          key === 'default' ? pathname + search + hash : key
        }
      />
    </>
  )
}

export default RootLayout
