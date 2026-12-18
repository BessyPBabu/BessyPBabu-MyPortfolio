import { notes, sections } from '../data/content'
import Section from './Section'

export default function Notes() {
  return (
    <Section id="notes" meta={sections.notes}>
      <ol className="grid gap-x-10 md:grid-cols-3">
        {notes.map((n, i) => (
          <li key={n.project + n.title} className="flex flex-col border-t border-line py-6">
            <p className="mb-3 flex items-center gap-2">
              <span className="font-mono text-xs text-muted">{String(i + 1).padStart(2, '0')}</span>
              <span className="inline-block rounded-sm bg-tint px-2 py-0.5 font-mono text-xs text-accent-text">{n.project}</span>
            </p>
            <h3 className="text-xl font-semibold leading-snug tracking-[-0.01em]">{n.title}</h3>
            <p className="mt-3 text-[0.9375rem] text-muted">{n.saw}</p>
            <p className="mt-3 text-[0.9375rem]">{n.story}</p>
            <p className="mt-4 border-l-2 border-brass pl-3 font-serif text-[0.9375rem] italic">{n.lesson}</p>
          </li>
        ))}
      </ol>
    </Section>
  )
}
