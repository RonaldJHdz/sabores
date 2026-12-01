# 🌽 Sabores de Cuscatlán

Recetario de cocina salvadoreña construido con **Next.js 16 (App Router)** y **Supabase**, desplegado en **Vercel**.
Proyecto de la actividad *Dominio del App Router y Gestión de Datos* del curso **KODIGO — Desarrollo Web Moderno con Next.js y Arquitecturas Serverless**.

🔗 **Sitio en producción:** _https://sabores-psi.vercel.app/_

## Descripción del proyecto

Landing page interactiva donde se pueden explorar recetas tradicionales de El Salvador (pupusas, sopa de gallina india, pan con pollo, atol de elote, etc.). Cada receta muestra ingredientes y preparación paso a paso, y se puede navegar por categorías, ordenar y buscar. También incluye un formulario de suscripción que guarda correos en la base de datos.

### Funcionalidades

- **Landing** con hero, categorías, recetas destacadas y suscripción al boletín.
- **Ruta dinámica `/recetas/[slug]`**: detalle de cada receta, con recetas relacionadas.
- **Ruta dinámica `/categorias/[slug]`**: recetas de una categoría, con orden por `?orden=recientes|rapidas|nombre`.
- **`/recetas`**: listado completo con búsqueda por `?q=`.
- **Operación de escritura**: suscripción al boletín mediante una Server Action.
- Diseño responsive (mobile-first) con Tailwind CSS v4.

## Cómo cumple lo pedido

| Requisito | Dónde |
|---|---|
| Next.js 16 + App Router | Carpeta `app/` (sin Pages Router) |
| 2 rutas dinámicas | `app/recetas/[slug]` y `app/categorias/[slug]` |
| `generateStaticParams`, `params` y `searchParams` | Ambas rutas dinámicas; `searchParams` en `/categorias/[slug]` y `/recetas` |
| Datos de Supabase en Server Components | `lib/data.ts`, consumido desde las páginas |
| Lectura desde la BD | `getCategories`, `getRecipeBySlug`, `searchRecipes`, etc. |
| Escritura en la BD | `app/actions.ts` (Server Action → tabla `subscribers`) |
| Varias tablas relacionadas | `categories` 1—N `recipes`, más `subscribers` |
| ≥ 5 registros de ejemplo | 9 recetas y 3 categorías en `supabase/schema.sql` |
| RLS | Políticas en `supabase/schema.sql` |
| Layouts anidados | `app/recetas/layout.tsx`, `app/categorias/layout.tsx` |
| Loading states y errores | `loading.tsx` (raíz, `recetas`, `recetas/[slug]`, `categorias/[slug]`), `error.tsx`, `not-found.tsx` |
| Variables de entorno | `.env.example` |

## Seguridad (RLS)

- `categories` y `recipes`: solo lectura pública (`SELECT` para `anon`).
- `subscribers`: el público solo puede `INSERT` con un correo válido; no existen políticas de lectura, edición ni borrado, por lo que la lista de correos no es accesible desde el cliente.
- Solo se usa la clave **anon**. Nunca se usa ni se expone la `service_role`.

## Instalación local

**Requisitos:** Node.js 20.9 o superior y una cuenta gratuita de [Supabase](https://supabase.com).

1. Clona el repositorio e instala dependencias:

   ```bash
   git clone https://github.com/RonaldJHdz/sabores
   cd sabores
   npm install
   ```

2. Crea un proyecto en Supabase y, en **SQL Editor**, ejecuta completo el archivo [`supabase/schema.sql`](supabase/schema.sql). Esto crea las tablas, las políticas RLS y los datos de ejemplo.

3. Copia las variables de entorno y complétalas:

   ```bash
   cp .env.example .env.local
   ```

4. Inicia el servidor de desarrollo:

   ```bash
   npm run dev
   ```

   Abre <http://localhost:3000>.

Para probar el build de producción: `npm run build && npm start`.

## Variables de entorno

| Variable | Descripción | Dónde obtenerla |
|---|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | URL del proyecto de Supabase | Supabase → Project Settings → API → Project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Clave pública `anon` (protegida por RLS) | Supabase → Project Settings → API → `anon` `public` |

> No subas `.env.local` al repositorio (ya está en `.gitignore`).

## Despliegue en Vercel

1. Sube el repositorio a GitHub (público).
2. En [vercel.com](https://vercel.com) → **Add New… → Project** → importa el repositorio.
3. En **Environment Variables** agrega las dos variables de la tabla anterior.
4. Pulsa **Deploy**. Vercel detecta Next.js automáticamente.

## Estructura

```
app/
  layout.tsx                 Layout raíz (fuentes, header, footer)
  page.tsx                   Landing
  loading.tsx  error.tsx  not-found.tsx
  actions.ts                 Server Action (suscripción)
  recetas/
    layout.tsx  loading.tsx  page.tsx   (búsqueda con ?q=)
    [slug]/  page.tsx  loading.tsx      (ruta dinámica)
  categorias/
    layout.tsx
    [slug]/  page.tsx  loading.tsx      (ruta dinámica, ?orden=)
components/                  Header, Footer, RecipeCard, Skeletons, SubscribeForm
lib/                         Cliente de Supabase, consultas y tipos
supabase/schema.sql          Tablas + RLS + datos de ejemplo
```

## Tecnologías

Next.js 16 · React 19 · TypeScript · Tailwind CSS 4 · Supabase (PostgreSQL) · Vercel
