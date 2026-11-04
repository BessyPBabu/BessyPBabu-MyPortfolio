import { journey, sections } from '../data/content'
import Section from './Section'

export default function Journey() {
  return (
    <Section id="journey" meta={sections.journey} rail>
      <ol>
        {journey.map((j) => (
          <li key={j.when} className="grid grid-cols-[5.5rem_1fr] sm:grid-cols-[7.5rem_1fr]">
            <p className="pt-0.5 font-mono text-sm font-medium text-accent-text">{j.when}</p>
            <div className="relative border-l border-line pb-9 pl-6 last:pb-0 sm:pl-8">
              <span aria-hidden className="absolute -left-[5px] top-2 h-[9px] w-[9px] rounded-full bg-accent" />
              <h3 className="font-sans text-base font-semibold leading-snug tracking-normal">{j.title}</h3>
              <p className="mt-1.5 max-w-2xl text-[0.9375rem] text-muted">{j.text}</p>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  )
}
