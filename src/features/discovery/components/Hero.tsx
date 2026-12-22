import type { FormEvent } from 'react'
import { PHOTOS } from '../data/photos'
import type { Filters } from '../lib/filters'
import { PROVINCES, type Province } from '../types'

type HeroProps = {
  query: string
  province: Province | null
  onSearch: (filters: Pick<Filters, 'query'>) => void
  onProvinceChange: (province: Province | null) => void
}

function Hero({ query, province, onSearch, onProvinceChange }: HeroProps) {
  const photo = PHOTOS.hero

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    onSearch({ query: String(data.get('buscar') ?? '').trim() })
  }

  const title = (
    <>
      <h1
        className={`font-display font-black leading-none tracking-tight uppercase ${
          photo
            ? 'text-[27px] sm:text-[34px] lg:text-[52px] text-crimson'
            : 'text-[31px] sm:text-[56px] lg:text-[84px]'
        }`}
      >
        Qué hacer gratis
        <br />
        en Argentina
      </h1>
      <p className="text-base sm:text-lg mt-3 sm:mt-4">
        Fiestas, recitales, ferias, talleres y muestras, con fecha y lugar.
      </p>
    </>
  )

  return (
    <div className="flex flex-col gap-4 sm:gap-5">
      {photo ? (
        <section className="relative aspect-[4/5] sm:aspect-[3/2] lg:aspect-[2/1] overflow-hidden bg-sheet stamp-cut">
          <img
            src={photo.src}
            alt={photo.alt}
            style={{ objectPosition: photo.position }}
            className="w-full h-[72%] sm:h-full object-cover"
          />
          <div className="absolute left-0 bottom-0 bg-sheet pl-6 pr-6 pt-5 pb-7 sm:pl-9 sm:pr-10 sm:pt-8 sm:pb-10">
            {title}
          </div>
        </section>
      ) : (
        <section className="bg-cobalt text-sheet stamp-cut px-6 pt-20 pb-9 sm:px-12 sm:pt-32 sm:pb-12 lg:px-16 lg:pt-44 lg:pb-16">
          {title}
        </section>
      )}

      <form
        role="search"
        onSubmit={handleSubmit}
        className="bg-sheet p-3 sm:p-4 grid grid-cols-1 sm:grid-cols-12 gap-2.5"
      >
        <input
          // Se vuelve a crear cuando la búsqueda cambia desde otro lado.
          key={query}
          name="buscar"
          type="search"
          defaultValue={query}
          aria-label="Buscar una actividad o una ciudad"
          placeholder="Buscá una actividad o una ciudad"
          className="field sm:col-span-6 lg:col-span-7 bg-canvas px-4 py-3 min-h-[52px] text-base placeholder:text-charcoal/70"
        />
        <select
          value={province ?? ''}
          onChange={(event) =>
            onProvinceChange((event.target.value || null) as Province | null)
          }
          aria-label="Elegir provincia"
          className="field sm:col-span-4 lg:col-span-3 bg-canvas pl-4 min-h-[52px] text-base font-medium"
        >
          <option value="">Toda Argentina</option>
          {PROVINCES.map((name) => (
            <option key={name}>{name}</option>
          ))}
        </select>
        <button type="submit" className="button sm:col-span-2 bg-crimson">
          Buscar
        </button>
      </form>
    </div>
  )
}

export default Hero
