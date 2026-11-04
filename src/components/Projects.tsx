import { ArrowUpRight } from 'lucide-react'
import { projects, sections, type Project } from '../data/content'
import DiagramPanel from './Diagrams'
import Reveal from './Reveal'
import { Heading } from './Section'

function CaseStudy({ p, index }: { p: Project; index: number }) {
  const flip = index % 2 === 1
  return (
    <article id={p.id} className="border-t border-line py-12 first:border-t-0 first:pt-0 md:py-16">
      <header className="mb-8 max-w-3xl">
        <p className="label mb-3">
          <span className="text-accent-text">{String(index + 1).padStart(2, '0')}</span> — {p.role} · {p.year}
        </p>
        <h3 className="text-[1.875rem] font-semibold leading-tight tracking-[-0.02em] sm:text-4xl">{p.title}</h3>
        <p className="mt-1 font-serif text-lg text-muted sm:text-xl">{p.subtitle}</p>
      </header>
      <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
        <div className={`lg:col-span-6 ${flip ? 'lg:order-2' : ''}`}>
          <p className="label mb-2">Problem</p>
          <p className="text-[1.0625rem]">{p.problem}</p>

          <ul className="mt-7 space-y-3 text-[0.9375rem]">
            {p.highlights.map((h) => (
              <li key={h} className="relative pl-5">
                <span aria-hidden className="absolute left-0 top-[0.7em] h-px w-3 bg-brass" />
                {h}
              </li>
            ))}
          </ul>

          <dl className="mt-8 grid grid-cols-3 gap-px border border-line bg-line">
            {p.stats.map((s) => (
              <div key={s.label} className="flex flex-col bg-surface px-3 py-3 sm:px-4">
                <dt className="order-2 mt-0.5 text-xs text-muted">{s.label}</dt>
                <dd className="font-mono text-lg font-medium text-accent-text sm:text-xl">{s.value}</dd>
              </div>
            ))}
          </dl>

          <ul className="mt-6 flex flex-wrap gap-1.5" aria-label={`${p.title} technologies`}>
            {p.tech.map((t) => (
              <li key={t} className="mtag">
                {t}
              </li>
            ))}
          </ul>

          {p.links.length > 0 && (
            <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium">
              {p.links.map((l) => (
                <li key={l.href}>
                  <a href={l.href} target="_blank" rel="noopener noreferrer" className="ulink inline-flex items-center gap-1 !text-accent-text">
                    {l.label}
                    <ArrowUpRight size={15} aria-hidden />
                    <span className="sr-only"> ({p.title}, opens in new tab)</span>
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>
        <div className={`space-y-5 lg:col-span-6 ${flip ? 'lg:order-1' : ''}`}>
          {p.diagrams
            .filter((d) => !(d.kind === 'layers' && d.wide))
            .map((d) => (
              <DiagramPanel key={d.title} d={d} />
            ))}
        </div>
      </div>
      {p.diagrams
        .filter((d) => d.kind === 'layers' && d.wide)
        .map((d) => (
          <div key={d.title} className="mt-10">
            <DiagramPanel d={d} />
          </div>
        ))}
    </article>
  )
}

export default function Projects() {
  return (
    <section id="projects" className="border-t border-line">
      <div className="wrap py-14 md:py-20">
        <Heading meta={sections.projects} className="mb-10 md:mb-12" />
        {projects.map((p, i) => (
          <Reveal key={p.id}>
            <CaseStudy p={p} index={i} />
          </Reveal>
        ))}
      </div>
    </section>
  )
}
