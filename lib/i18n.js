// Todos los textos del sitio, en español e inglés. Editá acá para cambiar copy.
export const dict = {
  es: {
    nav: { inicio: 'Inicio', quienes: 'Quiénes somos', servicios: 'Servicios', trabajos: 'Trabajos', clientes: 'Clientes', contacto: 'Contacto', menu: 'Menú', cerrar: 'Cerrar' },
    hero: {
      tagline: 'Estudio creativo de diseño integral. Creamos experiencias e identidades que van más allá del logo.',
    },
    quienes: {
      title: 'Estudio integral de consultoría y desarrollo creativo.',
      body: 'Estudio Distinto es un estudio creativo de experiencias integrales de diseño y comunicación, fundado en 2024 por Milena y Shirly, licenciadas en Diseño Integral por la Universidad Torcuato Di Tella. Con base en Buenos Aires, Argentina, trabajamos con marcas y proyectos a través de la colaboración, combinando estrategia y materialización: desde la conceptualización hasta la forma final. Diseñamos identidades de marca y sistemas visuales con aplicaciones en medios digitales, impresos y espaciales.',
    },
    fundadoras: {
      label: 'Equipo',
      intro: 'Somos Milena y Shirly. Nos complementamos: una pone las palabras, la otra encuentra la forma.',
      milena: { name: 'Milena', role: 'Estrategia y marketing', text: 'Conceptualiza rápido y pone en palabras las ideas.' },
      shirly: { name: 'Shirly', role: 'Diseño y materialización', text: 'Elige las formas para que las ideas tomen cuerpo.' },
    },
    afinidad: {
      title: 'Marcas y personas con voz propia.',
      lead: 'Acompañamos proyectos, marcas y personas que tienen, o buscan, una voz propia, un propósito diferencial o una visión detrás.',
      list: 'Artistas, personalidades, moda, gastronomía, cultura, real estate y más.',
      clientes: 'Algunas marcas que confiaron en nosotras.',
    },
    servicios: {
      title: 'Servicios creativos',
      lead: 'Trabajamos de la identidad de marca a la experiencia, tanto en el plano digital como físico.',
      items: [
        { n: 'Branding', d: 'Identidad visual / Naming / Sistema de marca / Manual de uso / Papelería / Aplicaciones' },
        { n: 'Dirección de arte', d: 'Concepto visual / Moodboards / Dirección de sesiones / Estilismo / Línea gráfica / Seguimiento de producción' },
        { n: 'Contenido para redes', d: 'Calendario editorial / Piezas gráficas / Reels y video corto / Plantillas / Feed y stories / Copy' },
        { n: 'Fotografía y producción', d: 'Fotografía de producto y retrato / Producción de sesiones / Casting / Locaciones / Edición y retoque' },
        { n: 'Estrategia de comunicación', d: 'Diagnóstico / Posicionamiento / Mensajes clave / Plan de comunicación / Canales / Métricas' },
        { n: 'Diseño web', d: 'Arquitectura de contenidos / Diseño de interfaz / Desarrollo / Versión bilingüe / Puesta online' },
        { n: 'Consultoría de marca', d: 'Auditoría de marca / Análisis de mercado / Hoja de ruta / Workshops / Acompañamiento' },
        { n: 'Marketing digital', d: 'Estrategia digital / Pauta publicitaria / Email marketing / SEO / Reportes' },
        { n: 'Packaging', d: 'Diseño estructural y gráfico / Etiquetas / Materiales y terminaciones / Prototipos / Producción' },
        { n: 'Eventos', d: 'Concepto y dirección / Identidad del evento / Señalética / Gráfica y piezas / Producción' },
      ],
    },
    proceso: {
      title: 'Nuestra metodología.',
      steps: [
        { t: 'Escucha', d: 'El equipo, su esencia, su contexto y su objetivo.' },
        { t: 'Investigación', d: 'Públicos, mercado y referencias de cualquier campo.' },
        { t: 'Concepto', d: 'La idea que ordena todo lo demás.' },
        { t: 'Materialización', d: 'Identidad, sistema y piezas, en digital y en físico.' },
        { t: 'Implementación', d: 'Acompañamos a la marca hasta que vive en el mundo.' },
      ],
    },
    trabajos: {
      title: 'Trabajos seleccionados.',
      empty: 'Próximamente',
      all: 'Todos',
    },
    contacto: {
      pasos: [
        { k: 'nombre', pre: 'Hola, soy', ph: 'tu nombre', post: '.' },
        { k: 'email', pre: 'Mi mail es', ph: 'tu@mail.com', post: '.' },
        { k: 'marca', pre: 'Mi marca o proyecto es', ph: 'nombre, web o Instagram', post: '.', opcional: true },
        { k: 'servicio', pre: 'Necesito ayuda con', post: '.', otros: 'Otros', otrosPh: '¿qué necesitás?' },
        { k: 'plazo', pre: 'Lo necesito para', post: '.', opciones: ['lo antes posible', 'dentro de 1 mes', 'en 2 o 3 meses', 'sin apuro'] },
        { k: 'mensaje', pre: 'Quiero contarles que', ph: 'contanos de tu proyecto', area: true },
      ],
      siguiente: 'Siguiente',
      saltear: 'Saltear',
      enviar: 'Enviar',
      enviando: 'Enviando…',
      ok: 'Gracias, recibimos tu mensaje. Te escribimos pronto.',
      error: 'No pudimos enviar el mensaje. Probá de nuevo o escribinos por mail.',
      emailInvalido: 'Revisá el mail, parece incompleto.',
      directo: 'O escribinos directo',
    },
    footer: { rights: 'Estudio Distinto. Buenos Aires, Argentina.' },
  },
  en: {
    nav: { inicio: 'Home', quienes: 'About us', servicios: 'Services', trabajos: 'Work', clientes: 'Clients', contacto: 'Contact', menu: 'Menu', cerrar: 'Close' },
    hero: {
      tagline: 'Creative studio for transdisciplinary design. We create experiences and identities that go beyond the logo.',
    },
    quienes: {
      title: 'A transdisciplinary studio for creative consulting and development.',
      body: 'Estudio Distinto is a creative studio for broad-scope design and communication experiences, founded in 2024 by Milena and Shirly, both graduates in Integral Design from Universidad Torcuato Di Tella. Based in Buenos Aires, Argentina, we work with brands and projects through collaboration, combining strategy and making: from concept to final form. We design brand identities and visual systems with applications across digital, print and spatial media.',
    },
    fundadoras: {
      label: 'Team',
      intro: 'We are Milena and Shirly. We complement each other: one finds the words, the other finds the form.',
      milena: { name: 'Milena', role: 'Strategy and marketing', text: 'She conceptualizes fast and puts ideas into words.' },
      shirly: { name: 'Shirly', role: 'Design and realization', text: 'She chooses the forms that let ideas take shape.' },
    },
    afinidad: {
      title: 'Brands and people with a voice of their own.',
      lead: 'We work with projects, brands and people who have, or are looking for, a voice of their own, a distinctive purpose or a vision behind them.',
      list: 'Artists, public figures, fashion, food, culture, real estate and more.',
      clientes: 'Some of the clients we’ve worked with.',
    },
    servicios: {
      title: 'Creative services',
      lead: 'We work from brand identity to experience, in both the digital and physical world.',
      items: [
        { n: 'Brand identity', d: 'Visual identity / Naming / Brand system / Usage guidelines / Stationery / Applications' },
        { n: 'Art direction', d: 'Visual concept / Moodboards / Shoot direction / Styling / Graphic language / Production follow-up' },
        { n: 'Social media content', d: 'Editorial calendar / Graphic pieces / Reels and short video / Templates / Feed and stories / Copy' },
        { n: 'Photography & production', d: 'Product and portrait photography / Shoot production / Casting / Locations / Editing and retouching' },
        { n: 'Communication strategy', d: 'Diagnosis / Positioning / Key messages / Communication plan / Channels / Metrics' },
        { n: 'Web design', d: 'Content architecture / Interface design / Development / Bilingual version / Launch' },
        { n: 'Brand consulting', d: 'Brand audit / Market analysis / Roadmap / Workshops / Ongoing support' },
        { n: 'Digital marketing', d: 'Digital strategy / Paid media / Email marketing / SEO / Reporting' },
        { n: 'Packaging', d: 'Structural and graphic design / Labels / Materials and finishes / Prototypes / Production' },
        { n: 'Events', d: 'Concept and direction / Event identity / Signage / Graphics and pieces / Production' },
      ],
    },
    proceso: {
      title: 'Our methodology.',
      steps: [
        { t: 'Listening', d: 'The team, its essence, its context and its goal.' },
        { t: 'Research', d: 'Audiences, market and references from any field.' },
        { t: 'Concept', d: 'The idea that organizes everything else.' },
        { t: 'Realization', d: 'Identity, system and pieces, digital and physical.' },
        { t: 'Implementation', d: 'We stay with the brand until it lives in the world.' },
      ],
    },
    trabajos: {
      title: 'Selected work.',
      empty: 'Coming soon',
      all: 'All',
    },
    contacto: {
      pasos: [
        { k: 'nombre', pre: 'Hi, I’m', ph: 'your name', post: '.' },
        { k: 'email', pre: 'My email is', ph: 'you@email.com', post: '.' },
        { k: 'marca', pre: 'My brand or project is', ph: 'name, website or Instagram', post: '.', opcional: true },
        { k: 'servicio', pre: 'I need help with', post: '.', otros: 'Other', otrosPh: 'what do you need?' },
        { k: 'plazo', pre: 'I need it', post: '.', opciones: ['as soon as possible', 'within 1 month', 'in 2 or 3 months', 'no rush'] },
        { k: 'mensaje', pre: 'I’d like to tell you that', ph: 'tell us about your project', area: true },
      ],
      siguiente: 'Next',
      saltear: 'Skip',
      enviar: 'Send',
      enviando: 'Sending…',
      ok: 'Thank you, we got your message. We’ll write back soon.',
      error: 'We couldn’t send your message. Please try again or email us.',
      emailInvalido: 'Please check your email, it looks incomplete.',
      directo: 'Or write to us directly',
    },
    footer: { rights: 'Estudio Distinto. Buenos Aires, Argentina.' },
  },
};

export const contacto = {
  email: 'hola@estudiodistinto.com',
  instagram: '@estudio.distinto',
  instagramUrl: 'https://instagram.com/estudio.distinto',
  telefono: '+54 11 3471 1308',
};
