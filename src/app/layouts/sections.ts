/**
 * Secciones de la home a las que llevan el menú y el pie.
 * `priority`: 1 es la primera que aparece en la tira cuando hay lugar.
 */
export const SECTIONS = [
  { id: 'actividades', label: 'Actividades', tone: 'sand', priority: 1 },
  { id: 'lugares', label: 'Lugares', tone: 'blush', priority: 4 },
  { id: 'agenda-semanal', label: 'Agenda semanal', tone: 'earth', priority: 2 },
  { id: 'provincias', label: 'Provincias', tone: 'slateink', priority: 3 },
  { id: 'que-es-entrea', label: 'Qué es Entrea', tone: 'cutout', priority: 4 },
] as const
