import type { ReactNode } from 'react'
import Reveal from './Reveal'

interface Meta {
  num: string
  label: string
  title: string
}

export function Heading({ meta, as: Tag = 'h2', className = '' }: { meta: Meta; as?: 'h2'; className?: string }) {
  return (
    <div className={className}>
      <p className="label mb-3">
        <span className="text-accent-text">{meta.num}</span> — {meta.label}
      </p>
      <Tag className="h2 max-w-xl">{meta.title}</Tag>
    </div>
  )
}

/** Standard section: heading on top, content below. With `rail`, the heading sits in a left column. */
export default function Section({ id, meta, rail = false, children }: { id: string; meta: Meta; rail?: boolean; children: ReactNode }) {
  return (
    <section id={id} className="border-t border-line">
      <div className="wrap py-14 md:py-20">
        {rail ? (
          <div className="grid gap-8 lg:grid-cols-12 lg:gap-12">
            <Heading meta={meta} className="lg:sticky lg:top-24 lg:col-span-4 lg:self-start" />
            <Reveal className="lg:col-span-8">{children}</Reveal>
          </div>
        ) : (
          <>
            <Heading meta={meta} className="mb-10 md:mb-12" />
            <Reveal>{children}</Reveal>
          </>
        )}
      </div>
    </section>
  )
}
