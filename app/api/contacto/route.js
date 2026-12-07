import { NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase';

const clean = (v, max) => (typeof v === 'string' ? v.trim().slice(0, max) : '');

export async function POST(req) {
  let body;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: 'bad request' }, { status: 400 });
  }

  // Campo trampa: si un bot lo completa, respondemos "ok" sin guardar nada.
  if (body.web) return NextResponse.json({ ok: true });

  const nombre = clean(body.nombre, 120);
  const email = clean(body.email, 200);
  const mensaje = clean(body.mensaje, 4000);
  const marca = clean(body.marca, 200) || null;
  const servicio = clean(body.servicio, 400) || null;
  const plazo = clean(body.plazo, 100) || null;
  if (!nombre || !mensaje || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ error: 'invalid' }, { status: 422 });
  }

  const sb = supabaseAdmin();
  if (!sb) {
    console.error('Falta configurar Supabase (SUPABASE_SERVICE_ROLE_KEY).');
    return NextResponse.json({ error: 'not configured' }, { status: 503 });
  }

  const { error } = await sb.from('contactos').insert({ nombre, email, mensaje, marca, servicio, plazo });
  if (error) {
    console.error('Supabase contactos:', error.message);
    return NextResponse.json({ error: 'db' }, { status: 500 });
  }
  return NextResponse.json({ ok: true });
}
