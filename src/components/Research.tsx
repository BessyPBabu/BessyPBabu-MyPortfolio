import { ArrowUpRight } from 'lucide-react'
import { research, sections } from '../data/content'
import Section from './Section'

export default function Research() {
  return (
    <Section id="research" meta={sections.research} rail>
      <figure className="border border-l-4 border-line border-l-accent bg-surface p-6 sm:p-8">
        <blockquote>
          <h3 className="font-serif text-xl font-semibold leading-snug tracking-[-0.01em] sm:text-2xl">
            {research.link ? (
              <a href={research.link} target="_blank" rel="noopener noreferrer" className="ulink">
                &ldquo;{research.title}&rdquo;
              </a>
            ) : (
              <>&ldquo;{research.title}&rdquo;</>
            )}
          </h3>
        </blockquote>
        <figcaption className="mt-3 font-mono text-xs text-muted">{research.venue}</figcaption>
        <p className="mt-4">{research.summary}</p>
        {research.link && (
          <a href={research.link} target="_blank" rel="noopener noreferrer" className="ulink mt-5 inline-flex items-center gap-1 text-sm font-medium !text-accent-text">
            Read the paper <ArrowUpRight size={15} aria-hidden />
            <span className="sr-only"> (opens in new tab)</span>
          </a>
        )}
      </figure>
    </Section>
  )
}
