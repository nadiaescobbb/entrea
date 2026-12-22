import { QueryClient } from '@tanstack/react-query'

// Vive fuera de React para que las rutas pidan datos antes de mostrarse.
export const queryClient = new QueryClient()
