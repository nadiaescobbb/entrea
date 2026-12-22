import { createBrowserRouter } from 'react-router'

import RootLayout from '../layouts/RootLayout'
import PublicLayout from '../layouts/PublicLayout'
import AuthLayout from '../layouts/AuthLayout'
import NotFoundPage from '../NotFoundPage'

import HomePage from '../../features/discovery/pages/HomePage'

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
            lazy: async () => ({
              Component: (await import('../../features/auth/pages/LoginPage'))
                .default,
            }),
          },
          {
            path: '/register',
            lazy: async () => ({
              Component: (await import('../../features/auth/pages/RegisterPage'))
                .default,
            }),
          },
        ],
      },
    ],
  },
])
