function About() {
  return (
    <section
      id="que-es-entrea"
      className="grid grid-cols-1 lg:grid-cols-12 gap-8 scroll-mt-28"
    >
      <h2 className="section-title lg:col-span-4">Qué es Entrea</h2>
      <div className="lg:col-span-8 max-w-[62ch] flex flex-col gap-5 text-lg sm:text-xl leading-relaxed">
        <p>
          Entrea es una agenda de actividades gratis en Argentina. La hicimos
          para no tener que revisar veinte cuentas de Instagram cada vez que
          querés salir.
        </p>
        <p>
          Podés buscar por fecha, tema o provincia. No hace falta crear una
          cuenta.
        </p>
        <p>
          Publicamos una actividad cuando confirmamos que es gratis. En cada una
          ves cuándo la actualizamos por última vez. Las fechas pueden cambiar,
          así que confirmá antes de viajar.
        </p>
      </div>
    </section>
  )
}

export default About
