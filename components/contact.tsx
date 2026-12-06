import { ArrowUpRight, Download, FileText, Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/brand-icons";
import { profile } from "@/lib/content";

export function Contact() {
  const links = [
    { label: 'Email', 
      value: profile.email, 
      href: "https://mail.google.com/mail/?view=cm&to=" + profile.email, 
      icon: Mail,
      external: true 
      },
    {
      label: "GitHub",
      value: "Peculiar-Faremi",
      href: profile.github,
      icon: GithubIcon,
      external: true,
    },
    ...(profile.linkedin
      ? [
          {
            label: "LinkedIn",
            value: "Profile",
            href: profile.linkedin,
            icon: LinkedinIcon,
            external: true,
          },
        ]
      : []),
    ...(profile.cvUrl
      ? [
          {
            label: "CV",
            value: "View PDF",
            href: profile.cvUrl,
            icon: FileText,
            external: true,
          },
          {
            label: "Download",
            value: "Save CV as PDF",
            href: profile.cvUrl,
            icon: Download,
            external: false,
            download: true,
          },
        ]
      : [
          {
            label: "CV",
            value: "Request by email",
            href: `mailto:${profile.email}?subject=CV%20request`,
            icon: FileText,
            external: false,
          },
        ]),
  ];

  return (
    <section id="contact" aria-labelledby="contact-title">
      <div className="mx-auto grid max-w-6xl gap-12 px-6 py-24 lg:grid-cols-[1.2fr_1fr] lg:items-end">
        <div className="flex flex-col gap-5">
          <p className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
            <span className="text-primary">05</span>
            <span aria-hidden="true" className="h-px w-8 bg-border" />
            Contact
          </p>
          <h2
            id="contact-title"
            className="text-4xl font-semibold tracking-tight text-balance text-foreground md:text-5xl"
          >
            Hiring for a backend role?
          </h2>
          <p className="max-w-lg leading-relaxed text-pretty text-muted-foreground">
            I&apos;m looking for{" "}
            {profile.targetRoles.join(", ").replace(/, ([^,]*)$/, " or $1")}{" "}
            roles, whether on-site, hybrid or remote. Email is the fastest way
            to reach me.
          </p>
          <p className="max-w-lg leading-relaxed text-pretty text-muted-foreground">
            Outside work: volunteering, listening to music, watching movies and
            reading books.
          </p>
        </div>
        <ul className="flex flex-col border-t border-border">
          {links.map(
            ({ label, value, href, icon: Icon, external, ...rest }) => (
              <li key={label} className="border-b border-border">
                <a
                  href={href}
                  {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
                  {...("download" in rest && rest.download
                    ? { download: "Peculiar-Faremi-CV.pdf" }
                    : {})}
                  className="group flex items-center gap-4 py-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                >
                  <Icon
                    aria-hidden="true"
                    className="size-4 text-muted-foreground"
                  />
                  <span className="w-20 font-mono text-xs uppercase tracking-[0.15em] text-muted-foreground">
                    {label}
                  </span>
                  <span className="flex-1 truncate text-foreground group-hover:text-primary">
                    {value}
                  </span>
                  <ArrowUpRight
                    aria-hidden="true"
                    className="size-4 text-muted-foreground group-hover:text-primary"
                  />
                </a>
              </li>
            ),
          )}
        </ul>
      </div>
    </section>
  );
}
