// Layout anidado: envuelve /recetas y /recetas/[slug]
export default function RecetasLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return <div className="mx-auto w-full max-w-6xl px-5 py-10">{children}</div>;
}
