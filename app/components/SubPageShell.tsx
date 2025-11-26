export default function SubPageShell({
  title,
  intro,
  children,
}: {
  title: string
  intro?: string
  children?: React.ReactNode
}) {
  return (
    <section className="section">
      <div className="mx-auto max-w-6xl px-4">
        <h1 className="text-4xl md:text-5xl font-extrabold">{title}</h1>
        {intro ? <p className="mt-3 text-lg max-w-3xl">{intro}</p> : null}
        <div className="mt-6 prose prose-slate dark:prose-invert max-w-none">
          {children}
        </div>
      </div>
    </section>
  )
}
