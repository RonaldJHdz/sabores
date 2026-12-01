-- ============================================================
-- Sabores de Cuscatlan - esquema de base de datos (Supabase)
-- Ejecutar completo en: Supabase > SQL Editor > New query > Run
-- Es idempotente: se puede volver a ejecutar sin duplicar datos.
-- ============================================================

-- 1) TABLAS -----------------------------------------------------------------

create table if not exists public.categories (
  id          bigint generated always as identity primary key,
  slug        text not null unique,
  name        text not null,
  description text not null,
  emoji       text not null,
  color       text not null default '#c8451d',
  created_at  timestamptz not null default now()
);

create table if not exists public.recipes (
  id           bigint generated always as identity primary key,
  slug         text not null unique,
  title        text not null,
  description  text not null,
  emoji        text not null,
  category_id  bigint not null references public.categories (id) on delete restrict,
  prep_minutes integer not null check (prep_minutes > 0),
  servings     integer not null check (servings > 0),
  difficulty   text not null check (difficulty in ('Fácil', 'Media', 'Difícil')),
  ingredients  text[] not null,
  steps        text[] not null,
  featured     boolean not null default false,
  created_at   timestamptz not null default now()
);

create index if not exists recipes_category_id_idx on public.recipes (category_id);

-- Suscriptores al boletin (unica tabla donde el publico puede ESCRIBIR)
create table if not exists public.subscribers (
  id         bigint generated always as identity primary key,
  email      text not null unique,
  created_at timestamptz not null default now(),
  constraint subscribers_email_format
    check (email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$')
);

-- 2) ROW LEVEL SECURITY -----------------------------------------------------

alter table public.categories  enable row level security;
alter table public.recipes     enable row level security;
alter table public.subscribers enable row level security;

-- Lectura publica del contenido (cualquiera puede ver recetas y categorias)
drop policy if exists "Lectura publica de categorias" on public.categories;
create policy "Lectura publica de categorias"
  on public.categories for select
  to anon, authenticated
  using (true);

drop policy if exists "Lectura publica de recetas" on public.recipes;
create policy "Lectura publica de recetas"
  on public.recipes for select
  to anon, authenticated
  using (true);

-- Suscriptores: el publico solo puede INSERTAR (con correo valido).
-- No hay politica de SELECT/UPDATE/DELETE, asi que nadie puede leer
-- ni modificar la lista de correos desde el cliente.
drop policy if exists "Cualquiera puede suscribirse" on public.subscribers;
create policy "Cualquiera puede suscribirse"
  on public.subscribers for insert
  to anon, authenticated
  with check (email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$');

-- 2.1) PERMISOS (GRANT) -------------------------------------------------------
-- En proyectos nuevos de Supabase las tablas creadas con SQL no reciben
-- permisos automaticos para los roles de la API. RLS filtra FILAS, pero
-- primero el rol necesita privilegios sobre la tabla; sin esto aparece
-- "permission denied for table ...".
grant usage on schema public to anon, authenticated;
grant select on public.categories, public.recipes to anon, authenticated;
grant insert on public.subscribers to anon, authenticated;

-- 3) DATOS DE EJEMPLO ---------------------------------------------------------

insert into public.categories (slug, name, description, emoji, color) values
  ('desayunos',         'Desayunos',         'Para empezar el día con energía y sabor de casa.', '🍳', '#f2b632'),
  ('platos-tipicos',    'Platos típicos',    'Los clásicos de la mesa salvadoreña.',             '🫓', '#c8451d'),
  ('postres-y-bebidas', 'Postres y bebidas', 'Dulces, atoles y refrescos tradicionales.',        '🥛', '#3f7a4a')
on conflict (slug) do nothing;

insert into public.recipes
  (slug, title, description, emoji, category_id, prep_minutes, servings, difficulty, ingredients, steps, featured)
select
  v.slug, v.title, v.description, v.emoji, c.id,
  v.prep_minutes, v.servings, v.difficulty, v.ingredients, v.steps, v.featured
from (values
  (
    'pupusas-revueltas',
    'Pupusas revueltas',
    'El plato nacional: tortillas gruesas de maíz rellenas de queso, frijol y chicharrón, doradas en comal.',
    '🫓', 'platos-tipicos', 60, 4, 'Media',
    array[
      '3 tazas de masa harina de maíz',
      '2 tazas de agua tibia',
      '1 cucharadita de sal',
      '250 g de quesillo',
      '1 taza de frijoles refritos',
      '200 g de chicharrón molido'
    ],
    array[
      'Mezcla la masa harina con la sal y el agua tibia hasta lograr una masa suave que no se pegue a las manos.',
      'Combina el quesillo, los frijoles y el chicharrón para formar el relleno revuelto.',
      'Forma una bolita de masa, hazle un hueco, agrega el relleno, ciérrala y aplánala con las palmas mojadas.',
      'Cocina en un comal bien caliente de 3 a 4 minutos por lado hasta que se dore.',
      'Sirve con curtido de repollo y salsa de tomate.'
    ],
    true
  ),
  (
    'yuca-frita-con-chicharron',
    'Yuca frita con chicharrón',
    'Yuca dorada y crujiente acompañada de chicharrón, curtido y salsa roja. Un antojito infaltable.',
    '🍟', 'platos-tipicos', 50, 4, 'Fácil',
    array[
      '1 kg de yuca pelada',
      '500 g de chicharrón de cerdo',
      'Aceite para freír',
      'Sal al gusto',
      'Curtido de repollo para acompañar',
      'Salsa de tomate casera'
    ],
    array[
      'Corta la yuca en bastones y cocínala en agua con sal hasta que esté tierna pero firme.',
      'Escúrrela muy bien y sécala con un paño.',
      'Fríe la yuca en aceite caliente hasta que esté dorada y crujiente.',
      'Sirve con el chicharrón, el curtido y la salsa.'
    ],
    true
  ),
  (
    'sopa-de-gallina-india',
    'Sopa de gallina india',
    'Caldo reconfortante con gallina criolla, verduras, chilacayote y hierbabuena. Ideal para domingo.',
    '🍲', 'platos-tipicos', 120, 6, 'Media',
    array[
      '1 gallina criolla en piezas',
      '2 elotes en trozos',
      '2 yucas medianas',
      '3 papas',
      '2 güisquiles',
      '1 manojo de hierbabuena',
      'Cebolla, ajo y chile dulce al gusto',
      'Sal y pimienta'
    ],
    array[
      'Hierve la gallina con cebolla, ajo y sal hasta que empiece a ablandar, unos 60 minutos.',
      'Agrega la yuca, los elotes y las papas y cocina 20 minutos más.',
      'Incorpora el güisquil y el chile dulce y cocina hasta que todo esté tierno.',
      'Añade la hierbabuena al final y rectifica la sal.',
      'Sirve caliente con limón, arroz y tortillas.'
    ],
    false
  ),
  (
    'pan-con-pollo',
    'Pan con pollo',
    'Sándwich salvadoreño en pan francés relleno de pollo en salsa de tomate, con pepino, rábano y berro.',
    '🥖', 'platos-tipicos', 90, 4, 'Media',
    array[
      '4 panes franceses',
      '1 pechuga de pollo grande',
      '4 tomates maduros',
      '1 chile dulce',
      '1 cebolla',
      'Pepino, rábano y berro para acompañar',
      'Achiote, sal y pimienta'
    ],
    array[
      'Cuece el pollo con sal y deshébralo.',
      'Licúa los tomates con chile dulce, cebolla y achiote y cocina la salsa 15 minutos.',
      'Mezcla el pollo con la salsa y deja hervir hasta que espese.',
      'Calienta el pan, rellénalo con el pollo y añade pepino, rábano y berro.',
      'Sirve de inmediato mientras está caliente.'
    ],
    true
  ),
  (
    'casamiento-con-huevo',
    'Casamiento con huevo',
    'Arroz y frijoles sofritos juntos, el desayuno más típico, acompañado de huevo, crema y plátano.',
    '🍚', 'desayunos', 30, 4, 'Fácil',
    array[
      '2 tazas de arroz cocido',
      '2 tazas de frijoles rojos cocidos',
      '1/2 cebolla picada',
      '2 cucharadas de aceite',
      '4 huevos',
      'Crema y plátano frito para acompañar'
    ],
    array[
      'Sofríe la cebolla en aceite hasta que esté transparente.',
      'Agrega los frijoles y machácalos ligeramente.',
      'Incorpora el arroz y mezcla hasta que se caliente y se integre.',
      'Fríe los huevos al gusto.',
      'Sirve el casamiento con huevo, crema y plátano.'
    ],
    false
  ),
  (
    'platanos-fritos-con-frijoles',
    'Plátanos fritos con frijoles y crema',
    'Plátano maduro dorado con frijoles colados y crema fresca. Dulce, salado y muy rápido de preparar.',
    '🍌', 'desayunos', 20, 2, 'Fácil',
    array[
      '3 plátanos maduros',
      'Aceite para freír',
      '1 taza de frijoles colados',
      'Crema fresca',
      'Queso duro rallado'
    ],
    array[
      'Pela los plátanos y córtalos en rodajas diagonales.',
      'Fríelos en aceite caliente hasta que estén dorados por ambos lados.',
      'Calienta los frijoles colados en un sartén.',
      'Sirve los plátanos con frijoles, crema y queso rallado.'
    ],
    true
  ),
  (
    'quesadilla-salvadorena',
    'Quesadilla salvadoreña',
    'Pan dulce y esponjoso de queso, harina de arroz y ajonjolí. Perfecta con café.',
    '🧀', 'postres-y-bebidas', 60, 8, 'Fácil',
    array[
      '1 taza de harina de arroz',
      '1 taza de queso duro rallado',
      '1/2 taza de crema',
      '1 taza de azúcar',
      '3 huevos',
      '1 cucharada de polvo de hornear',
      'Ajonjolí para decorar'
    ],
    array[
      'Precalienta el horno a 180 °C y engrasa un molde.',
      'Bate los huevos con el azúcar hasta que estén espumosos.',
      'Agrega la crema y el queso y mezcla.',
      'Incorpora la harina de arroz con el polvo de hornear en forma envolvente.',
      'Vierte en el molde, espolvorea ajonjolí y hornea de 35 a 40 minutos.'
    ],
    true
  ),
  (
    'atol-de-elote',
    'Atol de elote',
    'Bebida caliente, cremosa y dulce hecha con elote tierno, canela y leche.',
    '🌽', 'postres-y-bebidas', 40, 4, 'Fácil',
    array[
      '4 elotes tiernos',
      '4 tazas de leche',
      '1/2 taza de azúcar',
      '1 raja de canela',
      '1 pizca de sal'
    ],
    array[
      'Desgrana los elotes y licúalos con una taza de leche.',
      'Cuela la mezcla y llévala a una olla con el resto de la leche.',
      'Agrega el azúcar, la canela y la sal.',
      'Cocina a fuego bajo revolviendo hasta que espese, unos 20 minutos.',
      'Sirve caliente.'
    ],
    false
  ),
  (
    'horchata-de-morro',
    'Horchata de morro',
    'Refresco tradicional de semilla de morro con canela y cacao. Se sirve bien fría.',
    '🥛', 'postres-y-bebidas', 20, 6, 'Fácil',
    array[
      '1 taza de semilla de morro molida',
      '1/2 taza de arroz',
      '1 raja de canela',
      '6 tazas de agua',
      'Azúcar al gusto',
      'Hielo para servir'
    ],
    array[
      'Remoja el arroz con la canela durante 2 horas.',
      'Licúa el arroz y la canela con el morro molido y el agua.',
      'Cuela la mezcla con un paño fino.',
      'Endulza al gusto y sirve con mucho hielo.'
    ],
    false
  )
) as v(slug, title, description, emoji, category_slug, prep_minutes, servings, difficulty, ingredients, steps, featured)
join public.categories c on c.slug = v.category_slug
on conflict (slug) do nothing;
