import type { Province } from '../types'
import { PLACEHOLDER_PHOTOS } from './placeholderPhotos'

export type Photo = {
  /** Ruta dentro de public/, por ejemplo '/fotos/carnaval-de-lincoln.jpg'. */
  src: string
  /** Qué se ve en la foto. */
  alt: string
  /** Encuadre, por ejemplo 'center top'. */
  position?: string
}

export type Photos = {
  hero?: Photo
  topics?: Photo
  places: Partial<Record<'san-telmo' | 'bariloche' | 'mar-del-plata', Photo>>
  provinces: Partial<Record<Province, Photo>>
  /** La clave es el slug del evento. */
  events: Record<string, Photo>
}

// Acá van las fotos propias. Reemplazan a las de relleno, y son las únicas que
// se publican. Lo que no tiene foto se muestra con un color.
const OWN_PHOTOS: Photos = {
  places: {},
  provinces: {},
  events: {},
}

export const PHOTOS: Photos = import.meta.env.DEV
  ? {
      ...PLACEHOLDER_PHOTOS,
      ...OWN_PHOTOS,
      places: { ...PLACEHOLDER_PHOTOS.places, ...OWN_PHOTOS.places },
      provinces: { ...PLACEHOLDER_PHOTOS.provinces, ...OWN_PHOTOS.provinces },
      events: { ...PLACEHOLDER_PHOTOS.events, ...OWN_PHOTOS.events },
    }
  : OWN_PHOTOS
