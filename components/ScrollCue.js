'use client';
import { useEffect, useState } from 'react';

// Flechita que invita a seguir bajando; desaparece apenas se empieza a scrollear.
export default function ScrollCue() {
  const [bajo, setBajo] = useState(false);
  useEffect(() => {
    const f = () => setBajo(window.scrollY > 24);
    f();
    window.addEventListener('scroll', f, { passive: true });
    return () => window.removeEventListener('scroll', f);
  }, []);
  return (
    <svg className={'scroll-cue' + (bajo ? ' off' : '')} width="16" height="9" viewBox="0 0 16 9" aria-hidden="true">
      <polyline points="1,1 8,8 15,1" fill="none" stroke="currentColor" strokeWidth="1" />
    </svg>
  );
}
