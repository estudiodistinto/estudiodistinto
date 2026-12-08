'use client';
import { useEffect, useRef, useState } from 'react';
import { GLIFOS } from '@/lib/logoGlyphs';

// Logo principal (el de siempre) que cada tanto "se desordena": cada letra pasa al azar de mayúscula a minúscula
// y viceversa, sin que una palabra quede toda en mayúscula ni toda en minúscula. Después vuelve al logo principal.

const PALABRAS = [
  { letras: 'ESTUDIO', base: 288, x: 22, ancho: 770 },
  { letras: 'DISTINTO', base: 592, x: 12, ancho: 985 },
];
const SX = 1.84; // escala horizontal de las letras
const SY = 2.75; // escala vertical (las letras del logo son altas y angostas)
const SOLAPE = 0.9; // las letras de la manuscrita se pisan un poco

const par = (c) => ({ U: GLIFOS[c.toUpperCase()], L: GLIFOS[c.toLowerCase()] });
const ancho = (c) => {
  const { U, L } = par(c);
  return Math.min(Math.max(U.w, L.w), 94);
};

// posiciones fijas de cada letra (centro del casillero), iguales sea cual sea la combinación de mayúsculas
const DISEÑO = PALABRAS.map((p) => {
  const anchos = [...p.letras].map(ancho);
  const total = anchos.reduce((a, b) => a + b, 0) * SX * SOLAPE;
  const k = Math.min(1, p.ancho / total);
  let x = p.x;
  return [...p.letras].map((c, i) => {
    const w = anchos[i] * SX * SOLAPE * k;
    const cx = x + w / 2;
    x += w;
    return { c, cx, k };
  });
});

function sorteo() {
  return PALABRAS.map((p) => {
    const bits = [...p.letras].map(() => Math.random() < 0.5);
    if (bits.every(Boolean)) bits[Math.floor(Math.random() * bits.length)] = false;
    if (bits.every((b) => !b)) bits[Math.floor(Math.random() * bits.length)] = true;
    return bits; // true = mayúscula
  });
}

function Letras({ mayus }) {
  return (
    <svg className="logo-anim" viewBox="0 0 1020 620" aria-hidden="true">
      {DISEÑO.map((pal, pi) =>
        pal.map(({ c, cx, k }, i) => {
          const g = mayus[pi][i] ? GLIFOS[c.toUpperCase()] : GLIFOS[c.toLowerCase()];
          const sx = SX * k;
          const tx = cx - (g.w * sx) / 2;
          const ty = PALABRAS[pi].base - g.b * SY;
          return <path key={pi + '-' + i} d={g.d} transform={`translate(${tx.toFixed(1)} ${ty.toFixed(1)}) scale(${sx.toFixed(3)} ${SY})`} />;
        })
      )}
    </svg>
  );
}

export default function LogoAnimado() {
  const [mayus, setMayus] = useState(null); // null = se ve el logo principal
  const timers = useRef([]);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let vivo = true;
    const espera = (ms, fn) => {
      const t = setTimeout(() => vivo && fn(), ms);
      timers.current.push(t);
    };
    const reposo = () => espera(3200, desorden);
    const desorden = () => {
      let n = 0;
      const total = 22; // cuadros de azar
      const paso = () => {
        if (n >= total) {
          setMayus(null);
          reposo();
          return;
        }
        setMayus(sorteo());
        n += 1;
        espera(150, paso);
      };
      paso();
    };
    reposo();
    return () => {
      vivo = false;
      timers.current.forEach(clearTimeout);
      timers.current = [];
    };
  }, []);

  return (
    <span className="logo-wrap">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/logo.svg" alt="Estudio Distinto" className={mayus ? 'logo-oculto' : undefined} />
      {mayus && <Letras mayus={mayus} />}
    </span>
  );
}
