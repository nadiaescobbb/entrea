import { Link } from 'react-router'
import { SECTIONS } from './sections'

function SiteFooter() {
  return (
    <footer className="bg-charcoal text-sheet">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-12 flex flex-wrap items-center justify-between gap-x-10 gap-y-5 text-[15px]">
        <span className="font-display font-black text-xl uppercase">entrea</span>
        <nav aria-label="Pie de página" className="flex flex-wrap gap-x-7 gap-y-3">
          {SECTIONS.map(({ id, label }) => (
            <Link
              key={id}
              to={{ pathname: '/', hash: id }}
              className="hover:text-sand focus-visible:outline-current"
            >
              {label}
            </Link>
          ))}
        </nav>
      </div>
    </footer>
  )
}

export default SiteFooter
