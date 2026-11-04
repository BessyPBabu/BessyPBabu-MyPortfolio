import { process, sections } from '../data/content'
import Section from './Section'

export default function Process() {
  return (
    <Section id="process" meta={sections.process}>
      <ol className="grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-6 lg:gap-x-6">
        {process.map((s, i) => (
          <li key={s.title} className="relative border-t border-line pt-5">
            <span aria-hidden className="absolute -top-[5px] left-0 h-[9px] w-[9px] rounded-full bg-accent" />
            <p className="font-mono text-sm font-medium">
              <span className="text-accent-text">{String(i + 1).padStart(2, '0')}</span> {s.title}
            </p>
            <p className="mt-2 text-sm text-muted">{s.text}</p>
          </li>
        ))}
      </ol>
    </Section>
  )
}
