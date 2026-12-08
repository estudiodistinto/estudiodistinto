// Logos de clientes (los mismos de la presentación). Archivos en public/clientes/.
// `s` (opcional) achica un logo dentro de su caja: 0.8 = 20% más chico, 1.1 = 10% más grande.
// `dx` (opcional) corre el logo en pantallas grandes, como fracción de su caja (-0.15 = un poco a la izquierda).
// `mdx` (opcional) lo mismo que `dx`, pero en celular.
// `w` es el ancho en píxeles en pantallas grandes: se ajusta por logo para que todos
// se vean con un peso visual parecido.
export const clientes = [
  { name: 'The Chemist Look', logo: '/clientes/chemist.png', w: 110 },
  { name: 'Estée Lauder', logo: '/clientes/estee.png', w: 190, s: 1.4 },
  { name: 'Clinique', logo: '/clientes/clinique.png', w: 85, s: 1.4 },
  { name: 'Malba', logo: '/clientes/malba.png', w: 140, dx: -0.15, mdx: -0.12 },
  { name: 'School of Ideas in Neuroscience', logo: '/clientes/soi.png', w: 190, s: 1.42 },
  { name: 'Área Desarrollos', logo: '/clientes/area.png', w: 125, s: 0.8 },
  { name: 'Esquina Arq.', logo: '/clientes/esquina.png', w: 115 },
  { name: 'Vania Libros', logo: '/clientes/vania.png', w: 125, s: 0.8 },
  { name: 'KION', logo: '/clientes/kion.png', w: 92 },
  { name: 'Bercovich Real Estate', logo: '/clientes/bercovich.png', w: 180 },
  { name: 'Gallery Gang', logo: '/clientes/gallery-gang.png', w: 190, s: 1.1 },
  { name: 'Fundación Luis Felipe Noé', logo: '/clientes/noe.png', w: 90, s: 1.35 },
  { name: 'Espacio Central Park', logo: '/clientes/espacio-central-park.png', w: 70, s: 1.5 },
  { name: 'The Cream', logo: '/clientes/thecream.png', w: 105 },
  { name: 'Mecha Mendez', logo: '/clientes/mm.png', w: 80 },
  { name: 'Nencki Open Lab', logo: '/clientes/nencki.png', w: 90, s: 1.7 },
];
