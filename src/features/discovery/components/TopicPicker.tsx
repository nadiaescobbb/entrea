import { PHOTOS } from '../data/photos'
import type { Category } from '../types'

const TOPICS: { category: Category; label: string; className: string }[] = [
  { category: 'Música', label: 'Música', className: 'bg-cobalt text-sheet hover:bg-charcoal' },
  { category: 'Ferias y diseño', label: 'Ferias', className: 'bg-blush hover:bg-charcoal hover:text-sheet' },
  { category: 'Cine y teatro', label: 'Cine y teatro', className: 'bg-crimson text-sheet hover:bg-charcoal' },
  { category: 'Talleres', label: 'Talleres', className: 'bg-earth text-sheet hover:bg-charcoal' },
  { category: 'Aire libre', label: 'Aire libre', className: 'bg-sand hover:bg-charcoal hover:text-sheet' },
  { category: 'Ciencia y charlas', label: 'Ciencia', className: 'bg-slateink text-sheet hover:bg-charcoal' },
  { category: 'Fiestas populares', label: 'Fiestas', className: 'bg-canvas text-crimson hover:bg-charcoal hover:text-sheet' },
  { category: 'Muestras', label: 'Muestras', className: 'bg-charcoal text-sheet hover:bg-crimson' },
]

type TopicPickerProps = {
  onPick: (category: Category) => void
}

function TopicPicker({ onPick }: TopicPickerProps) {
  const photo = PHOTOS.topics

  return (
    <section className="lg:col-span-5 bg-sheet p-6 sm:p-9 lg:p-11 flex flex-col gap-8">
      <h2 className="section-title sm:text-[34px]">Elegí un tema</h2>
      {photo && (
        <div className="flex-1 min-h-[220px] relative">
          <img
            loading="lazy"
            src={photo.src}
            alt={photo.alt}
            style={{ objectPosition: photo.position }}
            className="absolute inset-0 w-full h-full object-cover stamp-cut"
          />
        </div>
      )}
      <div className={`grid grid-cols-2 ${photo ? '' : 'flex-1'}`}>
        {TOPICS.map(({ category, label, className }) => (
          <button
            key={category}
            type="button"
            onClick={() => onPick(category)}
            className={`min-h-[56px] px-4 text-left font-display font-extrabold text-base focus-visible:relative ${className}`}
          >
            {label}
          </button>
        ))}
      </div>
    </section>
  )
}

export default TopicPicker
