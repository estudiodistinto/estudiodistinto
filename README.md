# Estudio Distinto · Web

Sitio multipágina (Next.js) con textos en español e inglés (selector ES/EN), portfolio y formulario de contacto conectados a Supabase.

Páginas: **Inicio** (`/`), **Servicios** (`/servicios`), **Trabajos** (`/trabajos`), **Contacto** (`/contacto`).

## Dónde se edita cada cosa

| Qué querés cambiar | Archivo |
|---|---|
| Todos los textos (ES y EN) y los datos de contacto | `lib/i18n.js` |
| Logos de clientes | `lib/clientes.js` + archivos en `public/clientes/` |
| Fotos de Milena y Shirly | `app/page.js` (buscá el comentario "Reemplazá este bloque") |
| Colores, tamaños de letra, espacios | `app/globals.css` |
| Trabajos del portfolio | Tabla `trabajos` en Supabase (no hace falta tocar código) |

## Puesta en marcha

### 1. Probarlo en tu computadora
```bash
npm install
cp .env.example .env.local   # completá las claves de Supabase (paso 3)
npm run dev                  # abre http://localhost:3000
```
Sin Supabase configurado el sitio igual funciona: el portfolio muestra espacios "Próximamente" y el formulario avisa que falta configurar.

### 2. Subirlo a GitHub
1. Creá un repositorio nuevo en GitHub (por ejemplo `estudio-distinto-web`), privado.
2. En esta carpeta:
```bash
git init && git add . && git commit -m "Primera versión de la web"
git branch -M main
git remote add origin https://github.com/TU-USUARIO/estudio-distinto-web.git
git push -u origin main
```
El archivo `.gitignore` ya deja afuera `.env.local`, así que las claves no se suben.

### 3. Crear la base en Supabase
1. Creá un proyecto en supabase.com.
2. **SQL Editor > New query**, pegá el contenido de `supabase/schema.sql` y ejecutalo. Crea las tablas `trabajos` y `contactos` y el bucket de imágenes `trabajos`.
3. **Project Settings > API**: copiá `Project URL`, `anon public key` y `service_role key` a `.env.local` (ver `.env.example`).
   La `service_role` es secreta: solo va en el servidor, nunca en el código ni en GitHub.

### 4. Publicarlo
La opción más simple es **Vercel** (gratis para empezar):
1. En vercel.com, "Add New > Project" e importá el repositorio de GitHub.
2. En "Environment Variables" cargá las tres variables de `.env.example`.
3. Deploy. Cada `git push` a `main` actualiza el sitio.

### 5. Dominio
1. Comprá el dominio (en Argentina, `.com.ar` se gestiona en nic.ar; `.com` en cualquier registrador).
2. En Vercel: Project > Settings > Domains > agregá el dominio y seguí las instrucciones de DNS que te muestra.

## Cargar trabajos al portfolio
1. Supabase > **Storage > trabajos**: subí la imagen y copiá su URL pública.
2. Supabase > **Table Editor > trabajos > Insert row**: completá `titulo`, `cliente`, `servicio`, descripciones, pegá la URL en `imagen_url`, poné `orden` (1, 2, 3…) y marcá `publicado`.
3. En hasta un minuto aparece en `/trabajos`.

## Ver los mensajes de contacto
Supabase > Table Editor > `contactos`. Opcional más adelante: avisos por mail con Resend o un webhook de Supabase.

## Pendiente
- Logos de clientes (solo está el de Gallery Gang; el resto se muestra como texto).
- Fotos de Milena y Shirly.
- Trabajos del portfolio.
- Imágenes por servicio (el efecto hover de la presentación no se portó).
- Páginas por proyecto, si las quieren.
- Revisar con Shirly textos, colores y orden de secciones.
