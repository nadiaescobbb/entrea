import type { Photos } from './photos'

// Fotos de relleno para diseñar. Solo se ven con `npm run dev`: el build no
// las incluye, porque sus licencias piden nombrar al autor en la página.
// Se enlazan desde Wikimedia Commons, no se guardan en el proyecto.
export const PLACEHOLDER_PHOTOS: Photos = {
  hero: {
    // Gustavo Correa, CC BY 2.5 ar. https://commons.wikimedia.org/wiki/File:Carnaval_en_el_Aut%C3%B3dromo.jpg
    src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a1/Carnaval_en_el_Aut%C3%B3dromo.jpg/1280px-Carnaval_en_el_Aut%C3%B3dromo.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail',
    alt: 'Murga en el carnaval porteño, en 2020',
    position: 'center 35%',
  },
  topics: {
    // Aleposta, CC BY-SA 4.0. https://commons.wikimedia.org/wiki/File:Feria_en_la_playa.JPG
    src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/d/de/Feria_en_la_playa.JPG/500px-Feria_en_la_playa.JPG?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail',
    alt: 'Feria en la costa de Mar del Plata',
  },
  places: {
    'san-telmo': {
      // Helge Høifødt, CC BY-SA 3.0. https://commons.wikimedia.org/wiki/File:San_Telmo_Plaza_Dorrego.JPG
      src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4b/San_Telmo_Plaza_Dorrego.JPG/500px-San_Telmo_Plaza_Dorrego.JPG?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail',
      alt: 'Gente bailando tango en Plaza Dorrego, San Telmo',
    },
    bariloche: {
      // Phil Whitehouse, CC BY 2.0. https://commons.wikimedia.org/wiki/File:Bariloche_Centro_Civico.jpg
      src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a9/Bariloche_Centro_Civico.jpg/500px-Bariloche_Centro_Civico.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail',
      alt: 'Centro Cívico de Bariloche',
      position: '70% center',
    },
    'mar-del-plata': {
      // Eduardo N. Fortes, CC BY-SA 3.0. https://commons.wikimedia.org/wiki/File:Museo_Castagnino.jpg
      src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/0/00/Museo_Castagnino.jpg/500px-Museo_Castagnino.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail',
      alt: 'Villa Ortiz Basualdo, en Mar del Plata',
    },
  },
  provinces: {
    'Buenos Aires': {
      // Hrazdan33, CC BY-SA 4.0. https://commons.wikimedia.org/wiki/File:D%C3%ADa_de_Playa_en_Mar_del_Plata.jpg
      src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/9/92/D%C3%ADa_de_Playa_en_Mar_del_Plata.jpg/1280px-D%C3%ADa_de_Playa_en_Mar_del_Plata.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail',
      alt: 'Un día de playa en Mar del Plata',
    },
    CABA: {
      // Taken by the uploader, w:es:Usuario:Barcex, CC BY-SA 3.0. https://commons.wikimedia.org/wiki/File:Buenos_Aires_-_Plaza_Dorrego_-_20061204d.jpg
      src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/6/61/Buenos_Aires_-_Plaza_Dorrego_-_20061204d.jpg/1280px-Buenos_Aires_-_Plaza_Dorrego_-_20061204d.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail',
      alt: 'Esquina frente a Plaza Dorrego, en San Telmo',
    },
    Mendoza: {
      // Fernando Santiago Duo, CC BY-SA 3.0. https://commons.wikimedia.org/wiki/File:Oto%C3%B1o_en_Mendoza.JPG
      src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f3/Oto%C3%B1o_en_Mendoza.JPG/1280px-Oto%C3%B1o_en_Mendoza.JPG?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail',
      alt: 'Viñedos en otoño, en Mendoza',
    },
    'Río Negro': {
      // Hiroki Ogawa, CC BY 3.0. https://commons.wikimedia.org/wiki/File:Centro_C%C3%ADvico_Bariloche_Argentina_-_panoramio_(2).jpg
      src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c5/Centro_C%C3%ADvico_Bariloche_Argentina_-_panoramio_%282%29.jpg/1280px-Centro_C%C3%ADvico_Bariloche_Argentina_-_panoramio_%282%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail',
      alt: 'Centro Cívico de Bariloche',
    },
    Salta: {
      // Bachelot Pierre J-P, CC BY-SA 3.0. https://commons.wikimedia.org/wiki/File:Quebrada_de_las_Conchas,_Comuna_de_Cafayate,_provincia_de_Salta,_Argentina.JPG
      src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b5/Quebrada_de_las_Conchas%2C_Comuna_de_Cafayate%2C_provincia_de_Salta%2C_Argentina.JPG/1280px-Quebrada_de_las_Conchas%2C_Comuna_de_Cafayate%2C_provincia_de_Salta%2C_Argentina.JPG?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail',
      alt: 'Quebrada de las Conchas, en Salta',
    },
  },
  events: {
    // Ministerio de Cultura de la Nación, CC BY-SA 2.0. https://commons.wikimedia.org/wiki/File:Los_Palmeras.jpg
    'los-palmeras-en-la-fiesta-nacional-del-lago-federacion': {
      src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/1/18/Los_Palmeras.jpg/960px-Los_Palmeras.jpg',
      alt: 'Los Palmeras en vivo, en 2022',
    },
    // Jmmuguerza, CC BY-SA 4.0. https://commons.wikimedia.org/wiki/File:Cerro_Pirque_en_Fiesta_Nacional_de_la_Fruta_Fina_2018.jpg
    'fiesta-nacional-de-la-fruta-fina-el-hoyo': {
      src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/1/13/Cerro_Pirque_en_Fiesta_Nacional_de_la_Fruta_Fina_2018.jpg/960px-Cerro_Pirque_en_Fiesta_Nacional_de_la_Fruta_Fina_2018.jpg',
      alt: 'La Fiesta Nacional de la Fruta Fina en El Hoyo, en 2018',
    },
    // Gustavo Muñoz Clos, CC BY-SA 3.0. https://commons.wikimedia.org/wiki/File:Gauchito_Gil_-_Mercedes,_Ctes._-_panoramio.jpg
    'fiesta-del-gauchito-gil-paraje-zapallo': {
      src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/79/Gauchito_Gil_-_Mercedes%2C_Ctes._-_panoramio.jpg/960px-Gauchito_Gil_-_Mercedes%2C_Ctes._-_panoramio.jpg',
      alt: 'Puesto con remeras del Gauchito Gil en Mercedes, Corrientes',
    },
    // Claudio Elias, CC BY-SA 3.0. https://commons.wikimedia.org/wiki/File:Luyaba.jpg
    'festival-del-algarrobo-historico-luyaba': {
      src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/c/ca/Luyaba.jpg/960px-Luyaba.jpg',
      alt: 'El algarrobo histórico de Luyaba',
    },
    // Javier Sterbenc, CC BY-SA 4.0. https://commons.wikimedia.org/wiki/File:Foto_a%C3%A9rea_de_Santa_Rosa_de_Calamuchita.jpg
    'festival-del-rio-y-la-luna-santa-rosa-de-calamuchita': {
      src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a9/Foto_a%C3%A9rea_de_Santa_Rosa_de_Calamuchita.jpg/960px-Foto_a%C3%A9rea_de_Santa_Rosa_de_Calamuchita.jpg',
      alt: 'Santa Rosa de Calamuchita desde el aire',
    },
    // Jmmuguerza, CC BY-SA 4.0. https://commons.wikimedia.org/wiki/File:Rio_San_Antonio_02.jpg
    'fiesta-de-la-cerveza-san-antonio-de-arredondo': {
      src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/3/33/Rio_San_Antonio_02.jpg/960px-Rio_San_Antonio_02.jpg',
      alt: 'El río San Antonio en San Antonio de Arredondo',
    },
    // Claudio Elias, CC BY-SA 3.0. https://commons.wikimedia.org/wiki/File:San_Javier_C%C3%B3rdoba.jpg
    'teatro-comunitario-por-los-261-anos-del-pueblo-san-javier-y': {
      src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b7/San_Javier_C%C3%B3rdoba.jpg/960px-San_Javier_C%C3%B3rdoba.jpg',
      alt: 'La iglesia de San Javier y Yacanto',
    },
    // Roberto Fiadone, CC BY-SA 4.0. https://commons.wikimedia.org/wiki/File:Villa_de_Las_Rosas,_Feria_Regional_de_Gastronom%C3%ADa_y_Artesan%C3%ADas,_C%C3%B3rdoba_03.jpg
    'fiestas-populares-de-los-sabados-villa-las-rosas': {
      src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b3/Villa_de_Las_Rosas%2C_Feria_Regional_de_Gastronom%C3%ADa_y_Artesan%C3%ADas%2C_C%C3%B3rdoba_03.jpg/960px-Villa_de_Las_Rosas%2C_Feria_Regional_de_Gastronom%C3%ADa_y_Artesan%C3%ADas%2C_C%C3%B3rdoba_03.jpg',
      alt: 'Feria en la plaza San Martín de Villa Las Rosas',
    },
    // Santiago matamoro, CC BY-SA 3.0. https://commons.wikimedia.org/wiki/File:Interior_Estaci%C3%B3n_Santa_Fe.JPG
    'fiesta-provincial-de-la-chopera-santa-fe': {
      src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/3/32/Interior_Estaci%C3%B3n_Santa_Fe.JPG/960px-Interior_Estaci%C3%B3n_Santa_Fe.JPG',
      alt: 'Interior de la Estación Belgrano, en Santa Fe',
    },
    // Jofrigerio, CC BY-SA 4.0. https://commons.wikimedia.org/wiki/File:FeriadeArtesanias.jpg
    'feria-nacional-de-artesanias-cosquin': {
      src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a0/FeriadeArtesanias.jpg/960px-FeriadeArtesanias.jpg',
      alt: 'La feria de artesanías de Cosquín, en 2015',
    },
    // Claudio Elias, CC BY-SA 3.0. https://commons.wikimedia.org/wiki/File:La_Paz_Cordoba_03.jpg
    'concurso-de-la-empanada-casera-la-paz': {
      src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f1/La_Paz_Cordoba_03.jpg/960px-La_Paz_Cordoba_03.jpg',
      alt: 'La iglesia de La Paz, en Traslasierra',
    },
    // Vazquezdebat, CC BY-SA 4.0. https://commons.wikimedia.org/wiki/File:Cabezudos_en_el_Carnaval_de_Lincoln.jpg
    'carnaval-de-lincoln-lincoln': {
      src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/d/db/Cabezudos_en_el_Carnaval_de_Lincoln.jpg/960px-Cabezudos_en_el_Carnaval_de_Lincoln.jpg',
      alt: 'Cabezudos en el Carnaval de Lincoln, en 2011',
    },
    // Beatriz.V1.0, CC BY 4.0. https://commons.wikimedia.org/wiki/File:Jos%C3%A9_Luis_Hormaechea-2017.jpg
    'eclipse-anular-de-sol-con-prestamo-de-visores-gualjaina': {
      src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7e/Jos%C3%A9_Luis_Hormaechea-2017.jpg/960px-Jos%C3%A9_Luis_Hormaechea-2017.jpg',
      alt: 'Observación del eclipse anular de 2017 en Chubut',
    },
    // Jofrigerio, CC BY-SA 4.0. https://commons.wikimedia.org/wiki/File:Marcianito.JPG
    'festival-alienigena-capilla-del-monte': {
      src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/9/95/Marcianito.JPG/960px-Marcianito.JPG',
      alt: 'Escultura de un marciano en la zona de Capilla del Monte',
    },
    // Fernando de Gorocica, CC BY-SA 4.0. https://commons.wikimedia.org/wiki/File:Bah%C3%ADa_Redonda_-_El_Calafate.jpg
    'fiesta-nacional-del-lago-argentino-el-calafate': {
      src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ea/Bah%C3%ADa_Redonda_-_El_Calafate.jpg/960px-Bah%C3%ADa_Redonda_-_El_Calafate.jpg',
      alt: 'La bahía Redonda, en El Calafate',
    },
    // Roberto Fiadone, CC BY-SA 3.0. https://commons.wikimedia.org/wiki/File:Dique_La_Vi%C3%B1a_puerto.jpg
    'festival-del-pejerrey-las-rabonas': {
      src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e0/Dique_La_Vi%C3%B1a_puerto.jpg/960px-Dique_La_Vi%C3%B1a_puerto.jpg',
      alt: 'El dique La Viña, en Las Rabonas',
    },
    // Claudio Elias, CC BY-SA 3.0. https://commons.wikimedia.org/wiki/File:San_Carlos_Minas_02.jpg
    'festival-provincial-de-la-mineria-san-carlos-minas': {
      src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/6/69/San_Carlos_Minas_02.jpg/960px-San_Carlos_Minas_02.jpg',
      alt: 'La iglesia de San Carlos Minas',
    },
    // CarlosA.Barrio, CC BY-SA 4.0. https://commons.wikimedia.org/wiki/File:Angastaco_Salta.JPG
    'festival-de-la-uva-y-el-vino-patero-angastaco': {
      src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2d/Angastaco_Salta.JPG/960px-Angastaco_Salta.JPG',
      alt: 'Sembrados en Angastaco, Salta',
    },
    // Arcibel, CC BY-SA 3.0. https://commons.wikimedia.org/wiki/File:Neuquen_-_Rio_Limay_-_Paseo_de_la_Costa_01.jpg
    'fiesta-nacional-de-la-confluencia-neuquen': {
      src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ad/Neuquen_-_Rio_Limay_-_Paseo_de_la_Costa_01.jpg/960px-Neuquen_-_Rio_Limay_-_Paseo_de_la_Costa_01.jpg',
      alt: 'El Paseo de la Costa, junto al río Limay, en Neuquén',
    },
    // Silviaanac, CC BY-SA 4.0. https://commons.wikimedia.org/wiki/File:Villa_Uni%C3%B3n,_Departamento_Coronel_Felipe_Varela.jpg
    'fiesta-nacional-del-peon-vinador-villa-union': {
      src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d1/Villa_Uni%C3%B3n%2C_Departamento_Coronel_Felipe_Varela.jpg/960px-Villa_Uni%C3%B3n%2C_Departamento_Coronel_Felipe_Varela.jpg',
      alt: 'Viñedos de Villa Unión, La Rioja',
    },
    // Dr.Haus, CC BY-SA 3.0. https://commons.wikimedia.org/wiki/File:Parque_9_de_Julio_Tucuman.JPG
    'gimnasia-en-los-parques-san-miguel-de-tucuman': {
      src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/2/24/Parque_9_de_Julio_Tucuman.JPG/960px-Parque_9_de_Julio_Tucuman.JPG',
      alt: 'El lago del Parque 9 de Julio, en Tucumán',
    },
    // Francisco Goya, Dominio público. https://commons.wikimedia.org/wiki/File:La_gallina_ciega_(cart%C3%B3n_restaurado)_por_Francisco_de_Goya.jpg
    'goya-en-buenos-aires-caba': {
      src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/5/54/La_gallina_ciega_%28cart%C3%B3n_restaurado%29_por_Francisco_de_Goya.jpg/960px-La_gallina_ciega_%28cart%C3%B3n_restaurado%29_por_Francisco_de_Goya.jpg',
      alt: 'La gallina ciega, el cartón que pintó Goya para el tapiz',
    },
    // Beatrice Murch, CC BY-SA 2.0. https://commons.wikimedia.org/wiki/File:Museo_Nacional_de_Bellas_Artes_(12407).jpg
    'premio-nacional-a-la-trayectoria-artistica-caba': {
      src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2d/Museo_Nacional_de_Bellas_Artes_%2812407%29.jpg/960px-Museo_Nacional_de_Bellas_Artes_%2812407%29.jpg',
      alt: 'El Museo Nacional de Bellas Artes, en Buenos Aires',
    },
    // Liam Quinn, CC BY-SA 2.0. https://commons.wikimedia.org/wiki/File:Ushuaia_Harbour_(6320134680).jpg
    'festival-de-cine-del-fin-del-mundo-ushuaia': {
      src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/3/39/Ushuaia_Harbour_%286320134680%29.jpg/960px-Ushuaia_Harbour_%286320134680%29.jpg',
      alt: 'El puerto de Ushuaia',
    },
    // Gergas, CC BY-SA 3.0. https://commons.wikimedia.org/wiki/File:Forum_Santiago_del_Estero_2.JPG
    'santiago-del-estero-film-fest-santiago-del-estero': {
      src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/4/41/Forum_Santiago_del_Estero_2.JPG/960px-Forum_Santiago_del_Estero_2.JPG',
      alt: 'El Forum de Santiago del Estero de noche',
    },
  },
}
