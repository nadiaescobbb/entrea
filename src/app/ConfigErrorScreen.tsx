type ConfigErrorScreenProps = {
  problems: string[]
}

function ConfigErrorScreen({ problems }: ConfigErrorScreenProps) {
  return (
    <main className="min-h-screen flex items-center justify-center p-6">
      <section className="max-w-lg flex flex-col gap-4">
        <h1 className="text-2xl font-semibold">Falta configurar Entrea</h1>
        <p>
          La app no puede conectarse con Supabase porque la configuración está
          incompleta. Revisá el archivo <code>.env.local</code> a partir de{' '}
          <code>.env.example</code>.
        </p>
        <ul className="list-disc pl-5">
          {problems.map((problem) => (
            <li key={problem}>{problem}</li>
          ))}
        </ul>
      </section>
    </main>
  )
}

export default ConfigErrorScreen
