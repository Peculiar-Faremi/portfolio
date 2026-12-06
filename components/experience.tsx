import { SectionHeading } from '@/components/section-heading'
import { education, roles } from '@/lib/content'

export function Experience() {
  return (
    <section id="experience" aria-labelledby="experience-title" className="border-b border-border">
      <div className="mx-auto flex max-w-6xl flex-col gap-14 px-6 py-24">
        <SectionHeading
          id="experience-title"
          index="01"
          label="Professional experience"
          title="Backend engineering roles"
          description="Where I have built and maintained backend systems professionally."
        />

        <ol className="flex flex-col border-t border-border">
          {roles.map((r) => (
            <li
              key={r.role + r.organisation}
              className="grid gap-6 border-b border-border py-10 md:grid-cols-[14rem_1fr] md:gap-12"
            >
              <div className="flex flex-col gap-1 font-mono text-xs uppercase tracking-[0.15em] text-muted-foreground">
                <span>{r.period}</span>
                {r.location && <span>{r.location}</span>}
              </div>
              <div className="flex flex-col gap-5">
                <div className="flex flex-col gap-1">
                  <h3 className="text-2xl font-semibold tracking-tight text-foreground">{r.role}</h3>
                  <p className="text-primary">{r.organisation}</p>
                </div>
                <p className="max-w-2xl leading-relaxed text-pretty text-muted-foreground">{r.summary}</p>
                <ul className="flex max-w-2xl flex-col gap-3">
                  {r.responsibilities.map((item, i) => (
                    <li key={i} className="flex gap-3 leading-relaxed text-foreground">
                      <span aria-hidden="true" className="mt-2.5 h-px w-3 shrink-0 bg-primary" />
                      {item}
                    </li>
                  ))}
                </ul>
                <ul aria-label="Technologies" className="flex flex-wrap gap-2 font-mono text-xs">
                  {r.stack.map((t) => (
                    <li key={t} className="rounded border border-border px-2 py-0.5 text-muted-foreground">
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>

        <div className="grid gap-6 md:grid-cols-[14rem_1fr] md:gap-12">
          <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">Education</h3>
          <ul className="flex flex-col">
            {education.map((e, i) => (
              <li key={i} className="flex max-w-2xl flex-col gap-1">
                <p className="font-medium text-foreground">
                  {e.qualification} <span className="text-muted-foreground">· {e.institution}</span>
                </p>
                <span className="font-mono text-xs text-muted-foreground">{e.period}</span>
                <p className="text-sm leading-relaxed text-muted-foreground">{e.note}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
