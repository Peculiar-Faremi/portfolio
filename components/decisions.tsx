import { ArrowUpRight, Plus } from 'lucide-react'
import { SectionHeading } from '@/components/section-heading'
import { adrs } from '@/lib/content'

function List({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="flex flex-col gap-2">
      <h4 className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">{title}</h4>
      <ul className="flex flex-col gap-2">
        {items.map((i) => (
          <li key={i} className="flex gap-3 text-sm leading-relaxed text-foreground">
            <span aria-hidden="true" className="mt-2 h-px w-3 shrink-0 bg-border" />
            {i}
          </li>
        ))}
      </ul>
    </div>
  )
}

export function Decisions() {
  return (
    <section id="decisions" aria-labelledby="decisions-title" className="border-b border-border">
      <div className="mx-auto flex max-w-6xl flex-col gap-12 px-6 py-24">
        <SectionHeading
          id="decisions-title"
          index="04"
          label="Architecture decision records"
          title="Decisions, alternatives and tradeoffs"
          description="Short records of the choices behind the tracker. Each links to the code it describes."
        />

        <ul className="flex flex-col border-t border-border">
          {adrs.map((a) => (
            <li key={a.id} className="border-b border-border">
              <details className="group">
                <summary className="flex cursor-pointer list-none items-center gap-4 py-6 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring [&::-webkit-details-marker]:hidden">
                  <span className="w-20 shrink-0 font-mono text-xs text-primary">{a.id}</span>
                  <span className="flex-1 text-lg font-medium text-foreground">{a.title}</span>
                  <span className="hidden font-mono text-xs text-muted-foreground sm:inline">{a.status}</span>
                  <Plus aria-hidden="true" className="size-4 shrink-0 text-muted-foreground transition-transform group-open:rotate-45" />
                </summary>
                <div className="grid gap-8 pb-10 md:grid-cols-2 md:pl-24">
                  <div className="flex flex-col gap-2">
                    <h4 className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">Context</h4>
                    <p className="text-sm leading-relaxed text-foreground">{a.context}</p>
                  </div>
                  <div className="flex flex-col gap-2">
                    <h4 className="font-mono text-xs uppercase tracking-[0.2em] text-primary">Decision</h4>
                    <p className="text-sm leading-relaxed text-foreground">{a.decision}</p>
                  </div>
                  <List title="Alternatives considered" items={a.alternatives} />
                  <List title="Tradeoffs" items={a.tradeoffs} />
                  <List title="Consequences" items={a.consequences} />
                  <div className="flex flex-col gap-2">
                    <h4 className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">Implementation</h4>
                    <ul className="flex flex-wrap gap-2">
                      {a.refs.map((r) => (
                        <li key={r.label}>
                          <a
                            href={r.href}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1 rounded border border-border px-2 py-1 font-mono text-xs text-foreground transition-colors hover:border-primary hover:text-primary"
                          >
                            {r.label}
                            <ArrowUpRight aria-hidden="true" className="size-3" />
                            <span className="sr-only">(opens in a new tab)</span>
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </details>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
