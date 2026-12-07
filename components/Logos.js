'use client';
import { clientes } from '@/lib/clientes';

export default function Logos() {
  return (
    <div className="logos">
      {clientes.map((c) => (
        <div className="cell" key={c.name}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={c.logo} alt={c.name} style={{ width: c.w * 0.5 }} loading="lazy" />
        </div>
      ))}
    </div>
  );
}
