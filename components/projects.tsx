import { ArrowUpRight } from 'lucide-react'
import { SectionHeading } from '@/components/section-heading'
import { project } from '@/lib/content'

export function Projects() {
  return (
    <section id="project" aria-labelledby="project-title" className="border-b border-border">
      <div className="mx-auto flex max-w-6xl flex-col gap-12 px-6 py-24">
        <SectionHeading
          id="project-title"
          index="02"
          label="Featured project"
          title={project.title}
          description={project.summary}
        />

        <ul className="flex flex-wrap gap-3">
          {project.links.map((l, i) => (
            <li key={l.href}>
              <a
                href={l.href}
                target="_blank"
                rel="noreferrer"
                className={
                  i === 0
                    ? 'inline-flex h-10 items-center gap-2 rounded-md bg-primary px-4 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90'
                    : 'inline-flex h-10 items-center gap-2 rounded-md border border-border px-4 text-sm text-foreground transition-colors hover:border-muted-foreground'
                }
              >
                {l.label}
                <ArrowUpRight aria-hidden="true" className="size-4" />
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            </li>
          ))}
        </ul>
        <p className="-mt-6 text-sm leading-relaxed text-muted-foreground">
          Hosted on a free tier. The first request after a quiet period can take up to a minute.
        </p>

        <div className="grid gap-10 lg:grid-cols-[1fr_1.1fr]">
          <div className="flex flex-col gap-8">
            <div className="flex flex-col gap-4">
              <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">What it does</h3>
              <ul className="flex flex-col gap-3">
                {project.features.map((f) => (
                  <li key={f} className="flex gap-3 leading-relaxed text-foreground">
                    <span aria-hidden="true" className="mt-2.5 h-px w-3 shrink-0 bg-primary" />
                    {f}
                  </li>
                ))}
              </ul>
            </div>
            <div className="flex flex-col gap-4">
              <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">Built with</h3>
              <ul className="flex flex-wrap gap-2 font-mono text-xs">
                {project.stack.map((t) => (
                  <li key={t} className="rounded-md border border-border bg-card px-2.5 py-1 text-foreground">
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <figure className="overflow-hidden rounded-lg border border-border bg-card font-mono text-xs">
            <figcaption className="border-b border-border px-4 py-3 text-muted-foreground">API surface</figcaption>
            <table className="w-full text-left">
              <thead className="sr-only">
                <tr>
                  <th scope="col">Method</th>
                  <th scope="col">Path</th>
                  <th scope="col">Behaviour</th>
                </tr>
              </thead>
              <tbody>
                {project.endpoints.map((e) => (
                  <tr key={e.method + e.path} className="border-b border-border/60 last:border-b-0">
                    <td className="w-16 py-3 pl-4 align-top text-primary">{e.method}</td>
                    <td className="py-3 pr-3 align-top break-all text-foreground">{e.path}</td>
                    <td className="hidden py-3 pr-4 text-right align-top text-muted-foreground sm:table-cell">
                      {e.note}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </figure>
        </div>
      </div>
    </section>
  )
}
