import { PHOTOS } from '../data/photos'
import type { Province } from '../types'

const PLACES = [
  {
    id: 'san-telmo',
    name: 'San Telmo',
    province: 'CABA',
    color: 'bg-cobalt',
    text: 'Uno de los barrios más antiguos de Buenos Aires. Los domingos, su feria ocupa la calle Defensa.',
    action: 'Ver qué hay en CABA',
  },
  {
    id: 'bariloche',
    name: 'Bariloche',
    province: 'Río Negro',
    color: 'bg-sand',
    text: 'En la Patagonia, entre montañas y el lago Nahuel Huapi. Su Centro Cívico es de piedra y madera.',
    action: 'Ver qué hay en Río Negro',
  },
  {
    id: 'mar-del-plata',
    name: 'Mar del Plata',
    province: 'Buenos Aires',
    color: 'bg-blush',
    text: 'La playa más conocida del país. La casona Villa Ortiz Basualdo hoy es un museo de arte.',
    action: 'Ver qué hay en la provincia',
  },
] as const

type PlacesToVisitProps = {
  onPick: (province: Province) => void
}

function PlacesToVisit({ onPick }: PlacesToVisitProps) {
  return (
    <section
      id="lugares"
      className="scroll-mt-28 lg:col-span-7 bg-sheet p-6 sm:p-9 lg:p-11 flex flex-col gap-8"
    >
      <div className="flex flex-col gap-3">
        <h2 className="section-title sm:text-[34px]">Lugares para visitar</h2>
        <p className="text-base">
          Tres lugares para conocer si venís por primera vez.
        </p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-3 items-start gap-8 sm:gap-6">
        {PLACES.map(({ id, name, province, color, text, action }) => {
          const photo = PHOTOS.places[id]
          return (
            <button
              key={id}
              type="button"
              onClick={() => onPick(province)}
              className="group text-left"
            >
              {photo ? (
                <img
                  loading="lazy"
                  src={photo.src}
                  alt={photo.alt}
                  style={{ objectPosition: photo.position }}
                  className="w-full aspect-[16/10] sm:aspect-[3/4] object-cover stamp-cut"
                />
              ) : (
                <span className={`block h-24 sm:h-40 stamp-cut ${color}`} />
              )}
              <span className="block font-display font-extrabold text-lg leading-tight mt-4">
                {name}
              </span>
              <span className="block text-base leading-snug mt-2">{text}</span>
              <span className="block text-base font-semibold text-cobalt group-hover:text-crimson mt-3">
                {action}
              </span>
            </button>
          )
        })}
      </div>
    </section>
  )
}

export default PlacesToVisit
