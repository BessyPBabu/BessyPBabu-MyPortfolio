import { Download, MapPin } from 'lucide-react'
import { Github, Linkedin } from './BrandIcons'
import { site, stats } from '../data/content'

export default function Hero() {
  return (
    <section id="top" className="grain">
      <div className="wrap grid items-center gap-10 pb-14 pt-10 md:pb-20 md:pt-16 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-7">
          <h1 className="text-[2.5rem] font-semibold leading-[1.02] tracking-[-0.03em] sm:text-6xl lg:text-[4rem]">{site.name}</h1>
          <p className="mt-5 max-w-xl font-medium text-accent-text">{site.title}</p>
          <p className="mt-6 max-w-xl font-serif text-xl leading-snug sm:text-2xl">{site.tagline}</p>
          <p className="mt-6 flex items-start gap-2 text-sm text-muted">
            <MapPin size={16} className="mt-0.5 shrink-0" aria-hidden /> {site.location}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#projects" className="btn-primary">
              View Projects
            </a>
            <a href={site.resume} download className="btn-ghost">
              <Download size={15} aria-hidden /> Download Resume
            </a>
            <a href={site.github} target="_blank" rel="noopener noreferrer" className="btn-ghost">
              <Github /> GitHub
            </a>
            <a href={site.linkedin} target="_blank" rel="noopener noreferrer" className="btn-ghost">
              <Linkedin /> LinkedIn
            </a>
          </div>
        </div>
        <div className="lg:col-span-5 lg:justify-self-end">
          <div className="relative w-64 sm:w-80 lg:w-[22rem]">
            <div aria-hidden className="absolute inset-0 translate-x-3 translate-y-3 border border-accent sm:translate-x-4 sm:translate-y-4" />
            <img
              src="/headshot.jpg"
              alt={site.headshotAlt}
              width={877}
              height={887}
              fetchPriority="high"
              decoding="async"
              className="relative aspect-square w-full rounded-sm object-cover"
            />
          </div>
        </div>
      </div>
      <div className="border-y border-line bg-surface">
        <dl className="mx-auto grid max-w-content grid-cols-2 gap-px bg-line lg:grid-cols-5 [&>div]:bg-surface">
          {stats.map((s, i) => (
            <div key={s.label} className={`flex flex-col px-5 py-6 sm:px-8 ${i === stats.length - 1 ? 'col-span-2 lg:col-span-1' : ''}`}>
              <dt className="order-2 mt-1 text-sm text-muted">{s.label}</dt>
              <dd className="font-mono text-3xl font-medium text-accent-text">{s.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
