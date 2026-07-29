export function PageHeader({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string
  title: string
  description?: string
}) {
  return (
    <div className="border-b border-border">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-14 md:px-6 md:py-20">
        <p className="font-mono text-xs uppercase tracking-[0.3em] text-accent">
          {eyebrow}
        </p>
        <h1 className="text-display max-w-3xl text-balance font-sans text-5xl font-black uppercase md:text-7xl">
          {title}
        </h1>
        {description && (
          <p className="max-w-lg text-pretty text-base leading-relaxed text-muted-foreground">
            {description}
          </p>
        )}
      </div>
    </div>
  )
}
