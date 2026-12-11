// TEXTOS DE PRUEBA (inventados) para la vista /proyectos-prueba.
// Se reemplazan por los textos reales antes de pasar esta vista a /proyectos.
// La clave es el título del proyecto tal como está en Supabase (columna `titulo`).

const base = {
  anio: '2026',
  lugar: { es: 'Buenos Aires, Argentina', en: 'Buenos Aires, Argentina' },
  equipo: { es: 'Estudio Distinto', en: 'Estudio Distinto' },
};

export const textosPrueba = {
  'Área desarrollos': {
    anio: '2026',
    fotografia: 'Estudio Distinto',
    info: {
      es: 'Área nace como una desarrolladora que piensa cada edificio como un lugar para quedarse. Construimos el nombre, la identidad y un sistema gráfico que se apoya en la obra en proceso: la letra como planta, el logo como recorrido. Una marca que se lee igual en un cartel de obra que en una tarjeta.',
      en: 'Área was born as a developer that thinks of every building as a place to stay. We built the name, the identity and a graphic system that leans on the work in progress: the letter as a floor plan, the logo as a path. A brand that reads the same on a construction hoarding as on a business card.',
    },
  },
  Dimona: {
    anio: '2025',
    fotografia: 'Milena',
    info: {
      es: 'Joyas pensadas para usarse todos los días. Dirigimos la producción de fotos buscando luz natural, piel y gestos simples, para que las piezas se vean como lo que son: parte de quien las lleva.',
      en: 'Jewelry made to be worn every day. We art-directed the shoot around natural light, skin and simple gestures, so the pieces look like what they are: part of whoever wears them.',
    },
  },
  'The Chemist Look': {
    anio: '2026',
    fotografia: 'Estudio Distinto',
    info: {
      es: 'Una línea de dermocosmética que habla en voz baja y con datos. Desarrollamos el producto, el naming de cada protocolo y un sistema de etiquetas donde el color identifica el tratamiento. La campaña lleva esa lógica a la luz: cada protocolo tiene su propio clima.',
      en: 'A skincare line that speaks softly and with data. We developed the product, named each protocol and designed a label system where color identifies the treatment. The campaign takes that logic into light: each protocol has its own mood.',
    },
  },
  'Esquina arq.': {
    anio: '2025',
    fotografia: 'Estudio Distinto',
    info: {
      es: 'Un estudio de arquitectura e interiores que trabaja en el encuentro entre dos planos. La marca toma esa idea literal: una E que es también una esquina, un sistema de módulos y una paleta que va del papel al verde ácido.',
      en: 'An architecture and interiors studio that works where two planes meet. The brand takes that idea literally: an E that is also a corner, a modular system and a palette that runs from paper to acid green.',
    },
  },
  'Retratos de artistas': {
    anio: '2024',
    fotografia: 'Milena',
    info: {
      es: 'Retratos en el taller de la artista plástica Michelle Dabul. Una serie hecha sin apuro, entre bastidores, pigmentos y luz de ventana.',
      en: 'Portraits in the studio of visual artist Michelle Dabul. A slow series, among stretchers, pigments and window light.',
    },
  },
  'Contenido para redes para Vania Libros': {
    anio: '2024',
    fotografia: 'Milena',
    info: {
      es: 'Contenido de fotografía para las redes de una librería independiente. Libros, mesa y café: escenas cotidianas para que la librería se sienta como una casa.',
      en: 'Photography content for an independent bookstore’s social media. Books, table and coffee: everyday scenes so the bookstore feels like home.',
    },
  },
  'Estée Lauder': {
    anio: '2023',
    fotografia: 'Milena',
    info: {
      es: 'Fotografía de producto y dirección de arte para las fiestas: rojo, mármol y papel, con el producto siempre en el centro.',
      en: 'Product photography and art direction for the holidays: red, marble and paper, with the product always at the center.',
    },
  },
  Clinique: {
    anio: '2023',
    fotografia: 'Milena',
    info: {
      es: 'Fotografía de producto con una puesta mínima, blanca y precisa, fiel al lenguaje de la marca.',
      en: 'Product photography with a minimal, white and precise set, true to the brand’s language.',
    },
  },
  'School of Ideas in Neuroscience': {
    anio: '2025',
    lugar: { es: 'Varsovia, Polonia', en: 'Warsaw, Poland' },
    info: {
      es: 'Afiche para el programa intensivo de Nencki Open Lab, que entrena el pensamiento teórico en neurociencia. Gráficos de laboratorio, un amarillo que vibra y una tipografía que se corre del eje, como las buenas ideas.',
      en: 'Poster for Nencki Open Lab’s intensive program, which trains theoretical thinking in neuroscience. Lab charts, a vibrating yellow and type that slips off its axis, like good ideas do.',
    },
  },
  'Bercovich Group': {
    anio: '2024',
    info: {
      es: 'Rediseño del logotipo de un grupo de ingeniería y construcción con décadas de historia. Mantuvimos la órbita como gesto de identidad y redibujamos la palabra para que gane presencia y legibilidad.',
      en: 'Logo redesign for an engineering and construction group with decades of history. We kept the orbit as an identity gesture and redrew the word to gain presence and legibility.',
    },
  },
};

export function textoDe(titulo) {
  const t = textosPrueba[titulo] || {};
  return {
    anio: t.anio || base.anio,
    lugar: t.lugar || base.lugar,
    equipo: t.equipo || base.equipo,
    fotografia: t.fotografia || null,
    info: t.info || {
      es: 'Texto de prueba: acá va una descripción del proyecto, el contexto del cliente, qué hicimos y cómo lo pensamos.',
      en: 'Placeholder text: a description of the project, the client’s context, what we did and how we thought about it.',
    },
  };
}
