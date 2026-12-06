type SectionHeadingProps = {
  id: string
  index: string
  label: string
  title: string
  description?: string
}

export function SectionHeading({ id, index, label, title, description }: SectionHeadingProps) {
  return (
    <div className="flex flex-col gap-4">
      <p className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
        <span className="text-primary">{index}</span>
        <span aria-hidden="true" className="h-px w-8 bg-border" />
        {label}
      </p>
      <h2
        id={id}
        className="max-w-2xl text-3xl font-semibold tracking-tight text-balance text-foreground md:text-4xl"
      >
        {title}
      </h2>
      {description && (
        <p className="max-w-2xl leading-relaxed text-pretty text-muted-foreground">{description}</p>
      )}
    </div>
  )
}
