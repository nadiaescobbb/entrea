import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router'
import { useReturnTo } from '../../features/auth/lib/useReturnTo'
import { useSession } from '../../features/auth/session'
import { SECTIONS } from './sections'

const GUEST_LINKS = [
  { to: '/login', label: 'Iniciar sesión', className: 'strip-login' },
  { to: '/register', label: 'Crear cuenta', className: 'strip-signup' },
]

const MEMBER_LINKS = [
  { to: '/account', label: 'Mi cuenta', className: 'strip-signup' },
]

const ACCOUNT_PATHS = [
  '/login',
  '/register',
  '/verify-email',
  '/forgot-password',
  '/reset-password',
  '/account',
]

/** Sección de la home que está a la vista. */
function useCurrentSection(enabled: boolean) {
  const [current, setCurrent] = useState<string | null>(null)

  useEffect(() => {
    if (!enabled) return

    const update = () => {
      const passed = SECTIONS.map(({ id }) => document.getElementById(id))
        .filter((element) => element !== null)
        .filter((element) => element.getBoundingClientRect().top < 160)
        .sort(
          (a, b) =>
            b.getBoundingClientRect().top - a.getBoundingClientRect().top,
        )
      setCurrent(passed[0]?.id ?? null)
    }

    update()
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [enabled])

  return enabled ? current : null
}

function SiteHeader() {
  const { pathname, search } = useLocation()
  const isHome = pathname === '/'
  const session = useSession()
  const returnTo = useReturnTo()
  // Entre las pantallas de cuenta se conserva la página de origen.
  const from = ACCOUNT_PATHS.includes(pathname) ? returnTo : pathname + search
  const visibleSection = useCurrentSection(isHome)
  const current = pathname.startsWith('/actividades/')
    ? 'actividades'
    : visibleSection
  const [menuOpen, setMenuOpen] = useState(false)
  const headerRef = useRef<HTMLElement>(null)
  const toggleRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!menuOpen) return

    const onClick = (event: MouseEvent) => {
      if (!headerRef.current?.contains(event.target as Node)) setMenuOpen(false)
    }
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return
      setMenuOpen(false)
      toggleRef.current?.focus()
    }

    document.addEventListener('click', onClick)
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('click', onClick)
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [menuOpen])

  const links = SECTIONS.map(({ id, label, tone, priority }) => (
    <Link
      key={id}
      // Dentro de la home se conservan los filtros elegidos.
      to={{ pathname: '/', search: isHome ? search : '', hash: id }}
      data-tone={tone}
      data-priority={priority}
      aria-current={current === id ? 'true' : undefined}
      onClick={() => setMenuOpen(false)}
    >
      {label}
    </Link>
  ))

  const accountLinks = (session ? MEMBER_LINKS : GUEST_LINKS).map(({ to, label, className }) => (
    <Link
      key={to}
      to={to}
      state={{ from }}
      className={className}
      aria-current={pathname === to ? 'page' : undefined}
      onClick={() => setMenuOpen(false)}
    >
      {label}
    </Link>
  ))

  return (
    <header ref={headerRef} className="site-header sticky top-0 z-30 bg-canvas">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-3">
        <div className="strip stamp-cut">
          <Link to="/" className="strip-brand" aria-label="Entrea, ir al inicio">
            entrea
          </Link>
          <nav aria-label="Navegación principal" className="strip-links">
            {links}
          </nav>
          {accountLinks}
          <button
            ref={toggleRef}
            type="button"
            className="strip-toggle"
            aria-expanded={menuOpen}
            aria-controls="menu"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? 'Cerrar' : 'Menú'}
          </button>
        </div>
        <div
          id="menu"
          hidden={!menuOpen}
          className="strip-menu absolute inset-x-0 top-full px-4 sm:px-6 lg:px-8"
        >
          <nav aria-label="Menú" className="strip-panel stamp-cut">
            {links}
            {accountLinks}
          </nav>
        </div>
      </div>
    </header>
  )
}

export default SiteHeader
