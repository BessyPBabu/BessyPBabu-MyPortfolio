import { about, sections } from '../data/content'
import Section from './Section'

export default function About() {
  return (
    <Section id="about" meta={sections.about}>
      <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="space-y-5 text-[1.0625rem] lg:col-span-7">
          {about.paragraphs.map((p) => (
            <p key={p.slice(0, 20)}>{p}</p>
          ))}
        </div>
        <dl className="border-t border-line lg:col-span-5">
          {about.facts.map((f) => (
            <div key={f.label} className="grid grid-cols-[6.5rem_1fr] gap-4 border-b border-line py-3.5">
              <dt className="label pt-0.5">{f.label}</dt>
              <dd className="text-sm">{f.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </Section>
  )
}
