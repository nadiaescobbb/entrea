import type { DateFilter, DateOption, Filters } from '../lib/filters'
import {
  CATEGORIES,
  PROVINCES,
  type Category,
  type Province,
} from '../types'

type EventFiltersProps = {
  filters: Filters
  dateOptions: DateOption[]
  onChange: (changes: Partial<Filters>) => void
  onClear: () => void
}

const selectClass =
  'field bg-sheet pl-3.5 py-2 text-[15px] font-medium min-w-0'

function EventFilters({
  filters,
  dateOptions,
  onChange,
  onClear,
}: EventFiltersProps) {
  const dateLabel = dateOptions.find(
    (option) => option.value === filters.date,
  )?.label

  const active: { label: string; remove: Partial<Filters> }[] = [
    filters.query && {
      label: `Búsqueda: ${filters.query}`,
      remove: { query: '' },
    },
    dateLabel && { label: dateLabel, remove: { date: null } },
    filters.category && { label: filters.category, remove: { category: null } },
    filters.province && { label: filters.province, remove: { province: null } },
  ].filter((item) => !!item)

  return (
    <>
      <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2 sm:gap-2.5">
        <select
          aria-label="Filtrar por fecha"
          className={selectClass}
          value={filters.date ?? ''}
          onChange={(event) =>
            onChange({ date: (event.target.value || null) as DateFilter | null })
          }
        >
          <option value="">Cualquier fecha</option>
          {dateOptions.map(({ value, label }) => (
            <option key={value} value={value}>
              {label}
            </option>
          ))}
        </select>
        <select
          aria-label="Filtrar por tema"
          className={selectClass}
          value={filters.category ?? ''}
          onChange={(event) =>
            onChange({ category: (event.target.value || null) as Category | null })
          }
        >
          <option value="">Todos los temas</option>
          {CATEGORIES.map((category) => (
            <option key={category}>{category}</option>
          ))}
        </select>
        <select
          aria-label="Filtrar por provincia"
          className={selectClass}
          value={filters.province ?? ''}
          onChange={(event) =>
            onChange({ province: (event.target.value || null) as Province | null })
          }
        >
          <option value="">Todo el país</option>
          {PROVINCES.map((province) => (
            <option key={province}>{province}</option>
          ))}
        </select>
        <select
          aria-label="Ordenar por"
          className={selectClass}
          value={filters.sort}
          onChange={(event) =>
            onChange({
              sort: event.target.value === 'provincia' ? 'provincia' : 'fecha',
            })
          }
        >
          <option value="fecha">Por fecha</option>
          <option value="provincia">Por provincia</option>
        </select>
      </div>

      {active.length > 0 && (
        <div className="flex flex-wrap items-center gap-2.5">
          <span className="text-[15px]">Filtros</span>
          {active.map(({ label, remove }) => (
            <button
              key={label}
              type="button"
              aria-label={`Quitar filtro ${label}`}
              onClick={() => onChange(remove)}
              className="px-3 py-1.5 min-h-[40px] bg-cobalt text-sheet text-[15px] font-semibold hover:bg-crimson"
            >
              {label} ×
            </button>
          ))}
          <button
            type="button"
            onClick={onClear}
            className="text-[15px] font-semibold bg-charcoal text-sheet px-3 min-h-[40px] hover:bg-crimson"
          >
            Borrar filtros
          </button>
        </div>
      )}
    </>
  )
}

export default EventFilters
