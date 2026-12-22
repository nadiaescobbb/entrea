import type { ComponentType } from 'react'
import { createBrowserRouter } from 'react-router'

import RootLayout from '../layouts/RootLayout'
import PublicLayout from '../layouts/PublicLayout'
import AuthLayout from '../layouts/AuthLayout'
import NotFoundPage from '../NotFoundPage'

import { eventsLoader } from '../../features/discovery/api/events'
import EventPage from '../../features/discovery/pages/EventPage'
import EventsError from '../../features/discovery/pages/EventsError'
import EventsLoading from '../../features/discovery/pages/EventsLoading'
import HomePage from '../../features/discovery/pages/HomePage'

const withEvents = {
  loader: eventsLoader,
  errorElement: <EventsError />,
  hydrateFallbackElement: <EventsLoading />,
}

type PageModule = { default: ComponentType }

// Las cuentas son un prototipo sin conectar: se ven solo en desarrollo.
const accountPage = (load: () => Promise<PageModule>) => async () => {
  const page = import.meta.env.DEV
    ? await load()
    : await import('../../features/auth/pages/AccountsUnavailablePage')
  return { Component: page.default }
}

export const router = createBrowserRouter([
  {
    element: <RootLayout />,
    children: [
      {
        element: <PublicLayout />,
        children: [
          {
            path: '/',
            element: <HomePage />,
            ...withEvents,
          },
          {
            path: '/actividades/:slug',
            element: <EventPage />,
            ...withEvents,
          },
          {
            path: '*',
            element: <NotFoundPage />,
          },
        ],
      },
      {
        element: <AuthLayout />,
        children: [
          {
            path: '/login',
            lazy: accountPage(() => import('../../features/auth/pages/LoginPage')),
          },
          {
            path: '/register',
            lazy: accountPage(() => import('../../features/auth/pages/RegisterPage')),
          },
          {
            path: '/verify-email',
            lazy: accountPage(() => import('../../features/auth/pages/VerifyEmailPage')),
          },
          {
            path: '/forgot-password',
            lazy: accountPage(() => import('../../features/auth/pages/ForgotPasswordPage')),
          },
          {
            path: '/reset-password',
            lazy: accountPage(() => import('../../features/auth/pages/ResetPasswordPage')),
          },
          {
            path: '/account',
            lazy: accountPage(() => import('../../features/auth/pages/AccountPage')),
          },
        ],
      },
    ],
  },
])
