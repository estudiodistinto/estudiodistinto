'use client';
import { clientes } from '@/lib/clientes';

// Reparte los logos en filas parejas: 2 filas en pantallas grandes, 3 en celular.
function filas(n) {
  const base = Math.floor(clientes.length / n);
  const extra = clientes.length % n; // las primeras filas reciben uno más
  const out = [];
  let i = 0;
  for (let r = 0; r < n; r++) {
    const cant = base + (r < extra ? 1 : 0);
    out.push(clientes.slice(i, i + cant));
    i += cant;
  }
  return out;
}

function Bloque({ n, clase }) {
  return (
    <div className={'logos ' + clase}>
      {filas(n).map((fila, i) => (
        <div className="row" key={i}>
          {fila.map((c) => (
            <div className="box" key={c.name}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={c.logo} alt={c.name} loading="lazy" style={c.s || c.dx || c.mdx ? { ...(c.mdx ? { '--mdx': c.mdx } : {}), ...(c.s ? { width: `${c.s * 100}%`, height: `${c.s * 100}%` } : {}), ...(c.dx ? { transform: `translateX(${c.dx * 100}%)` } : {}) } : undefined} />
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}

export default function Logos() {
  return (
    <>
      <Bloque n={2} clase="only-desktop" />
      <Bloque n={3} clase="only-mobile" />
    </>
  );
}
