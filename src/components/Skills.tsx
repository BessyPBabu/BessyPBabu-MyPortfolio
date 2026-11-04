import { learning, sections, skills } from '../data/content'
import Section from './Section'

export default function Skills() {
  return (
    <Section id="skills" meta={sections.skills}>
      <div className="border-y border-line">
        {skills.map((s) => (
          <div key={s.group} className="grid gap-3 border-b border-line py-6 last:border-b-0 lg:grid-cols-12 lg:gap-8">
            <h3 className="font-serif text-xl font-semibold tracking-[-0.01em] lg:col-span-2">{s.group}</h3>
            <ul className="flex flex-wrap content-start gap-1.5 lg:col-span-6">
              {s.items.map((i) => (
                <li key={i} className="mtag">
                  {i}
                </li>
              ))}
            </ul>
            <p className="font-mono text-xs leading-relaxed text-muted lg:col-span-4">
              <span className="text-accent-text">Used for:</span> {s.usedFor}
            </p>
          </div>
        ))}
      </div>
      <div className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-2 bg-tint px-4 py-3.5">
        <p className="label !text-ink">Currently learning</p>
        <ul className="flex flex-wrap gap-1.5">
          {learning.map((l) => (
            <li key={l} className="mtag">
              {l}
            </li>
          ))}
        </ul>
      </div>
    </Section>
  )
}
