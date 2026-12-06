import { ArrowUpRight } from 'lucide-react'
import { SectionHeading } from '@/components/section-heading'
import { designTopics, lifecycle, type Status } from '@/lib/content'

function Node({ title, lines, accent }: { title: string; lines: string[]; accent?: boolean }) {
  return (
    <div
      className={`flex flex-col gap-1.5 rounded-md border px-4 py-3 ${accent ? 'border-primary/60 bg-primary/5' : 'border-border bg-background'}`}
    >
      <span className={`text-sm font-semibold ${accent ? 'text-primary' : 'text-foreground'}`}>{title}</span>
      {lines.map((l) => (
        <span key={l} className="text-muted-foreground">
          {l}
        </span>
      ))}
    </div>
  )
}

function Edge({ label }: { label: string }) {
  return (
    <div className="flex items-center gap-2 py-1 pl-4 text-muted-foreground lg:flex-col lg:justify-center lg:py-0 lg:pl-0">
      <span aria-hidden="true" className="h-5 w-px bg-border lg:h-px lg:w-8" />
      <span>{label}</span>
      <span aria-hidden="true" className="h-5 w-px bg-border lg:h-px lg:w-8" />
    </div>
  )
}

function Architecture() {
  return (
    <figure className="flex flex-col gap-4 rounded-lg border border-border bg-card p-5 font-mono text-xs md:p-8">
      <div className="flex flex-col lg:flex-row lg:items-stretch">
        <div className="flex flex-col gap-2 lg:w-44">
          <Node title="Clients" lines={['Netlify frontend', 'Swagger UI', 'UptimeRobot']} />
        </div>
        <Edge label="HTTPS · JSON" />
        <div className="flex-1">
          <Node
            accent
            title="FastAPI service (Docker on Render)"
            lines={[
              'routers → dependencies → services',
              'auth · rate limit · validation',
              'cache read / invalidate',
              '/health answers without I/O',
            ]}
          />
        </div>
        <Edge label="SQL / RESP" />
        <div className="flex flex-col gap-2 lg:w-52">
          <Node title="PostgreSQL" lines={['Prisma Postgres', 'system of record']} />
          <Node title="Redis" lines={['Upstash', 'list cache · rate limits']} />
        </div>
      </div>
      <figcaption className="leading-relaxed text-muted-foreground">
        One service, one database, one cache. No queues or background workers: every operation completes inside the request.
      </figcaption>
    </figure>
  )
}

function StatusTag({ status }: { status: Status }) {
  return (
    <span
      className={`ml-2 inline-block rounded border px-1.5 py-px align-middle font-mono text-[11px] uppercase tracking-wider ${
        status === 'implemented' ? 'border-primary/50 text-primary' : 'border-border text-muted-foreground'
      }`}
    >
      {status}
    </span>
  )
}

export function SystemDesign() {
  return (
    <section id="system-design" aria-labelledby="system-design-title" className="border-b border-border">
      <div className="mx-auto flex max-w-6xl flex-col gap-20 px-6 py-24">
        <SectionHeading
          id="system-design-title"
          index="03"
          label="Engineering decisions & system design"
          title="How the Job Application Tracker works, and why"
          description="Each topic explains what the code does, shows where it lives, and gives the reasoning behind it. Anything not yet built is marked as proposed."
        />

        <div className="flex flex-col gap-6">
          <h3 className="flex items-baseline gap-3 text-xl font-semibold tracking-tight text-foreground">
            <span className="font-mono text-sm text-primary">A</span>System architecture
          </h3>
          <Architecture />
        </div>

        <div className="flex flex-col gap-6">
          <h3 className="flex items-baseline gap-3 text-xl font-semibold tracking-tight text-foreground">
            <span className="font-mono text-sm text-primary">B</span>Request lifecycle
          </h3>
          <p className="max-w-2xl leading-relaxed text-muted-foreground">
            Tracing an authenticated <code className="font-mono text-sm text-foreground">GET /applications/getall</code>. FastAPI
            resolves dependencies in order, so a request is rejected at the cheapest possible step.
          </p>
          <ol className="grid gap-px overflow-hidden rounded-lg border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
            {lifecycle.map((s, i) => (
              <li key={s.step} className="flex flex-col gap-2 bg-card p-5">
                <span className="font-mono text-xs text-primary">
                  {String(i + 1).padStart(2, '0')} · {s.step}
                </span>
                <p className="text-sm leading-relaxed text-muted-foreground">{s.detail}</p>
              </li>
            ))}
          </ol>
        </div>

        {designTopics.map((t) => (
          <article key={t.id} aria-labelledby={`topic-${t.id}`} className="grid gap-8 border-t border-border pt-12 lg:grid-cols-[1fr_1fr]">
            <div className="flex flex-col gap-5">
              <h3 id={`topic-${t.id}`} className="flex items-baseline gap-3 text-xl font-semibold tracking-tight text-foreground">
                <span className="font-mono text-sm text-primary">{t.letter}</span>
                {t.title}
              </h3>
              <p className="leading-relaxed text-pretty text-muted-foreground">{t.summary}</p>
              <ul className="flex flex-col gap-3">
                {t.points.map((p) => (
                  <li key={p.text} className="flex gap-3 text-sm leading-relaxed text-foreground">
                    <span aria-hidden="true" className={`mt-2 h-px w-3 shrink-0 ${p.status === 'proposed' ? 'bg-muted-foreground' : 'bg-primary'}`} />
                    <span>
                      {p.text}
                      {p.status && <StatusTag status={p.status} />}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="flex flex-col gap-5">
              {t.code && (
                <figure className="overflow-hidden rounded-lg border border-border bg-card">
                  <figcaption className="flex items-center justify-between border-b border-border px-4 py-2.5 font-mono text-xs text-muted-foreground">
                    {t.code.file}
                    <a
                      href={t.code.href}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 text-foreground hover:text-primary"
                    >
                      Source <ArrowUpRight aria-hidden="true" className="size-3" />
                      <span className="sr-only">for {t.code.file} (opens in a new tab)</span>
                    </a>
                  </figcaption>
                  <pre className="overflow-x-auto p-4 font-mono text-xs leading-relaxed text-foreground">
                    <code>{t.code.snippet}</code>
                  </pre>
                </figure>
              )}
              <div className="flex flex-col gap-2 rounded-lg border border-dashed border-border p-5">
                <span className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">Reasoning</span>
                <p className="text-sm leading-relaxed text-foreground">{t.reasoning}</p>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
