import type { ReactNode } from 'react'

type AuthScreenProps = {
  title: string
  description: ReactNode
  /** Color de la estampilla, con su color de texto. */
  color: string
  children: ReactNode
  /** Ayuda para recorrer el prototipo. No es parte del diseño. */
  demo?: ReactNode
}

function AuthScreen({
  title,
  description,
  color,
  children,
  demo,
}: AuthScreenProps) {
  return (
    <>
      <div className="grid grid-cols-1 gap-4 sm:gap-6 lg:gap-8 lg:grid-cols-2">
        <section
          className={`stamp-cut p-7 sm:p-10 lg:p-12 flex flex-col justify-end gap-4 lg:min-h-[520px] ${color}`}
        >
          <h1 className="font-display font-black uppercase tracking-tight leading-none text-[32px] sm:text-[44px] lg:text-[56px] text-balance">
            {title}
          </h1>
          <p className="text-base sm:text-lg max-w-[42ch] wrap-anywhere">{description}</p>
        </section>
        <div className="bg-sheet p-6 sm:p-10 lg:p-12 flex flex-col justify-center gap-7">
          {children}
        </div>
      </div>
      <aside aria-label="Ayuda del prototipo" className="bg-cutout p-5 mt-8 text-[15px] flex flex-col items-start gap-3">
        <p>Prototipo: no se guarda ni se envía ningún dato.</p>
        {demo}
      </aside>
    </>
  )
}

export default AuthScreen
