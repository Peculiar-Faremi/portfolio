import { ArrowDownRight, Download, FileText, Mail } from 'lucide-react'
import { GithubIcon, LinkedinIcon } from '@/components/brand-icons'
import { primaryStack, profile } from '@/lib/content'

const trace = [
  { method: 'POST', path: '/login', note: '200 · tokens' },
  { method: 'GET', path: '/applications/getall', note: 'cache hit' },
  { method: 'PATCH', path: '/applications/7/status', note: 'cache cleared' },
  { method: 'GET', path: '/applications/getall', note: 'miss · postgres' },
]

const linkClass =
  'inline-flex h-11 items-center gap-2 rounded-md border border-border px-4 text-sm font-medium text-foreground transition-colors hover:border-muted-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring'

export function Hero() {
  return (
    <section id="home" aria-labelledby="hero-title" className="relative overflow-hidden border-b border-border">
      <div
        aria-hidden="true"
        className="bg-grid pointer-events-none absolute inset-0 opacity-40 [mask-image:radial-gradient(ellipse_at_top_left,black_30%,transparent_75%)]"
      />
      <div className="relative mx-auto grid max-w-6xl gap-14 px-6 py-20 md:py-28 lg:grid-cols-[1.35fr_1fr] lg:items-end">
        <div className="flex flex-col gap-7">
          <p className="fade-up flex flex-wrap items-center gap-3 font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
            <span aria-hidden="true" className="size-2 rounded-full bg-primary" />
            {profile.role}
            <span aria-hidden="true" className="text-border">
              /
            </span>
            {profile.availability}
          </p>

          <h1
            id="hero-title"
            className="fade-up text-5xl font-semibold leading-[1.05] tracking-tight text-balance text-foreground md:text-6xl"
            style={{ animationDelay: '80ms' }}
          >
            {profile.name}
          </h1>

          <p
            className="fade-up max-w-xl text-lg leading-relaxed text-pretty text-muted-foreground"
            style={{ animationDelay: '160ms' }}
          >
            {profile.intro}
          </p>

          <ul
            aria-label="Primary technologies"
            className="fade-up flex flex-wrap gap-2 font-mono text-xs"
            style={{ animationDelay: '220ms' }}
          >
            {primaryStack.map((t) => (
              <li key={t} className="rounded-md border border-border bg-card px-2.5 py-1 text-foreground">
                {t}
              </li>
            ))}
          </ul>

          <div className="fade-up flex flex-wrap gap-3" style={{ animationDelay: '280ms' }}>
            <a
              href="#experience"
              className="group inline-flex h-11 items-center gap-2 rounded-md bg-primary px-5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            >
              View experience
              <ArrowDownRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </a>
            {profile.cvUrl ? (
              <div className="inline-flex">
                <a
                  href={profile.cvUrl}
                  target="_blank"
                  rel="noreferrer"
                  className={`${linkClass} rounded-r-none`}
                >
                  <FileText aria-hidden="true" className="size-4" />
                  View CV
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
                <a
                  href={profile.cvUrl}
                  download="Peculiar-Faremi-CV.pdf"
                  aria-label="Download CV as PDF"
                  title="Download CV"
                  className={`${linkClass} -ml-px rounded-l-none px-3`}
                >
                  <Download aria-hidden="true" className="size-4" />
                </a>
              </div>
            ) : (
              <a href={`mailto:${profile.email}?subject=CV%20request`} className={linkClass}>
                <FileText aria-hidden="true" className="size-4" />
                Request CV
              </a>
            )}
            <a href={profile.github} target="_blank" rel="noreferrer" className={linkClass}>
              <GithubIcon className="size-4" />
              GitHub
            </a>
            {profile.linkedin && (
              <a href={profile.linkedin} target="_blank" rel="noreferrer" className={linkClass}>
                <LinkedinIcon className="size-4" />
                LinkedIn
              </a>
            )}
            <a href={"https://mail.google.com/mail/?view=cm&to=" + profile.email} target="_blank" rel="noreferrer" className={linkClass}>
              <Mail aria-hidden="true" className="size-4" />
              <span className="sr-only">Email </span>
              <span className="hidden sm:inline">{profile.email}</span>
              <span className="sm:hidden" aria-hidden="true">
                Email
              </span>
            </a>
          </div>
        </div>

        <figure
          className="fade-up overflow-hidden rounded-lg border border-border bg-card/80 font-mono text-xs backdrop-blur"
          style={{ animationDelay: '360ms' }}
        >
          <div className="flex items-center justify-between border-b border-border px-4 py-3 text-muted-foreground">
            <span>job-application-tracker</span>
            <span className="text-primary">request trace</span>
          </div>
          <ol className="flex flex-col">
            {trace.map((line, i) => (
              <li
                key={i}
                className="grid grid-cols-[3.5rem_1fr] items-center gap-x-3 gap-y-1 border-b border-border/60 px-4 py-3 last:border-b-0 sm:grid-cols-[3.5rem_1fr_auto]"
              >
                <span className="text-primary">{line.method}</span>
                <span className="truncate text-foreground">{line.path}</span>
                <span className="col-start-2 text-muted-foreground sm:col-start-auto">{line.note}</span>
              </li>
            ))}
          </ol>
          <figcaption className="border-t border-border px-4 py-3 leading-relaxed text-muted-foreground">
            A write clears the user&apos;s cached lists, so the next read goes to PostgreSQL.
          </figcaption>
        </figure>
      </div>
    </section>
  )
}
