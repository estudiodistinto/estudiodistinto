import { createClient } from '@supabase/supabase-js';

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const anon = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
// Acepta la clave secreta con cualquiera de los nombres (Vercel la carga como SUPABASE_SECRET_KEY).
const service = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_SECRET_KEY;

// Lectura pública (trabajos publicados). Devuelve null si todavía no configuraste Supabase.
export function supabasePublic() {
  if (!url || !anon) return null;
  return createClient(url, anon, { auth: { persistSession: false } });
}

// Solo servidor: escribe los mensajes de contacto. Nunca importar desde un componente cliente.
export function supabaseAdmin() {
  if (!url || !service) return null;
  return createClient(url, service, { auth: { persistSession: false } });
}
