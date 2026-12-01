import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-xl flex-col items-center gap-4 px-5 py-28 text-center">
      <span className="text-6xl" aria-hidden="true">
        🍽️
      </span>
      <h1 className="font-display text-3xl font-bold">No encontramos esa receta</h1>
      <p className="text-tinta/70">
        La página que buscas no existe o fue movida.
      </p>
      <Link
        href="/recetas"
        className="mt-2 rounded-full bg-brasa px-6 py-3 font-semibold text-white transition hover:bg-brasa/90"
      >
        Ver todas las recetas
      </Link>
    </div>
  );
}
