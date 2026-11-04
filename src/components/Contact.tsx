import { ArrowUpRight } from 'lucide-react'
import { contact, sections, site } from '../data/content'
import Reveal from './Reveal'

const rows = [
  { label: 'Email', value: site.email, href: `mailto:${site.email}`, external: false },
  { label: 'LinkedIn', value: 'linkedin.com/in/bessypbabu', href: site.linkedin, external: true },
  { label: 'GitHub', value: 'github.com/BessyPBabu', href: site.github, external: true },
  { label: 'Resume', value: 'Download PDF', href: site.resume, external: false, download: true },
]

export default function Contact() {
  const meta = sections.contact
  return (
    <section id="contact" className="border-t border-line">
      <div className="wrap grid gap-10 py-14 md:py-20 lg:grid-cols-12 lg:gap-14">
        <Reveal className="min-w-0 lg:col-span-6">
          <p className="label mb-3">
            <span className="text-accent-text">{meta.num}</span> — {meta.label}
          </p>
          <h2 className="font-serif text-[2.5rem] font-semibold leading-[1.04] tracking-[-0.03em] sm:text-6xl">{meta.title}</h2>
          <p className="mt-6 max-w-md text-muted">{contact.open}</p>
        </Reveal>
        <Reveal className="min-w-0 lg:col-span-6 lg:self-end">
          <ul className="border-b border-line">
            {rows.map((r) => (
              <li key={r.label} className="border-t border-line">
                <a
                  href={r.href}
                  {...(r.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  {...(r.download ? { download: true } : {})}
                  className="group flex items-center justify-between gap-4 py-5"
                >
                  <span className="label w-20 shrink-0">{r.label}</span>
                  <span className="min-w-0 flex-1 break-all text-base sm:break-words sm:text-lg underline decoration-transparent underline-offset-4 transition-colors group-hover:text-accent-text group-hover:decoration-accent-text">
                    {r.value}
                  </span>
                  <ArrowUpRight size={20} className="shrink-0 text-accent-text" aria-hidden />
                  {r.external && <span className="sr-only">(opens in new tab)</span>}
                </a>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}
