import Link from "next/link";

const links = [
  { href: "/", label: "Inicio" },
  { href: "/recetas", label: "Recetas" },
  { href: "/#categorias", label: "Categorías" },
];

export default function Header() {
  return (
    <header className="sticky top-0 z-20 border-b border-black/5 bg-crema/85 backdrop-blur">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-6 gap-y-2 px-5 py-3">
        <Link href="/" className="font-display text-xl font-bold text-brasa">
          🌽 Sabores de Cuscatlán
        </Link>
        <nav aria-label="Principal">
          <ul className="flex items-center gap-5 text-sm font-medium">
            {links.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className="rounded-full px-3 py-1.5 transition hover:bg-brasa/10 hover:text-brasa"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
