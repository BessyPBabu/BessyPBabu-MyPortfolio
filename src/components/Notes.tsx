import { notes, sections } from '../data/content'
import Section from './Section'

function Row({ label, children }: { label: string; children: string }) {
  return (
    <div className="grid grid-cols-[4.25rem_1fr] gap-3 py-1">
      <dt className="label pt-1 !tracking-[0.08em]">{label}</dt>
      <dd className="text-[0.9375rem]">{children}</dd>
    </div>
  )
}

export default function Notes() {
  return (
    <Section id="notes" meta={sections.notes}>
      <ul className="grid gap-x-14 md:grid-cols-2">
        {notes.map((n) => (
          <li key={n.project + n.problem} className="border-t border-line py-6">
            <p className="mb-2 inline-block rounded-sm bg-tint px-2 py-0.5 font-mono text-xs text-accent-text">{n.project}</p>
            <dl>
              <Row label="Problem">{n.problem}</Row>
              {n.cause && <Row label="Cause">{n.cause}</Row>}
              <Row label="Fix">{n.fix}</Row>
            </dl>
          </li>
        ))}
      </ul>
    </Section>
  )
}
