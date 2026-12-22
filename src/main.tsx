import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { RouterProvider } from 'react-router'
import { router } from './app/router'
import AppProviders from './app/providers/AppProviders'
import ConfigErrorScreen from './app/ConfigErrorScreen'
import { envResult } from './shared/lib/env'
import './styles/index.css'

const rootElement = document.getElementById('root')

if (!rootElement) {
  throw new Error('No se encontró el elemento root')
}

createRoot(rootElement).render(
  <StrictMode>
    {envResult.ok ? (
      <AppProviders>
        <RouterProvider router={router} />
      </AppProviders>
    ) : (
      <ConfigErrorScreen problems={envResult.problems} />
    )}
  </StrictMode>,
)
