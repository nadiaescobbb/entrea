
import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabaseClient'

function App() {
  const [status, setStatus] = useState('Comprobando conexión...')

  useEffect(() => {
    async function checkConnection() {
      const { error } = await supabase
        .from('profiles')
        .select('*')
        .limit(1)

      if (error) {
        setStatus(`Error: ${error.message}`)
        return
      }

      setStatus('Conexión correcta con Supabase')
    }

    void checkConnection()
  }, [])

  return (
    <main className="min-h-screen flex flex-col items-center justify-center gap-4">
      <h1 className="text-3xl font-semibold">Entrea</h1>
      <p>{status}</p>
    </main>
  )
}

export default App
