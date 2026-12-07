'use client';
import { clientes } from '@/lib/clientes';

// Dos líneas parejas: la primera con la mitad (redondeada hacia arriba) y la segunda con el resto.
export default function Logos() {
  const corte = Math.ceil(clientes.length / 2);
  const filas = [clientes.slice(0, corte), clientes.slice(corte)];
  return (
    <div className="logos">
      {filas.map((fila, i) => (
        <div className="row" key={i}>
          {fila.map((c) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img key={c.name} src={c.logo} alt={c.name} style={{ width: c.w * 0.5 }} loading="lazy" />
          ))}
        </div>
      ))}
    </div>
  );
}
