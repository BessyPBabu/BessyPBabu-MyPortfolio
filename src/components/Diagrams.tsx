import { ArrowDown, ArrowRight } from 'lucide-react'
import type { DNode, Diagram, FlowStep } from '../data/content'

function Node({ n, accent = false }: { n: DNode; accent?: boolean }) {
  return (
    <div className={`node ${accent ? 'border-accent-text' : ''}`}>
      <p className="font-medium">{n.label}</p>
      {n.note && <p className="mt-0.5 text-xs text-muted">{n.note}</p>}
    </div>
  )
}

function Connector() {
  return <div aria-hidden className="ml-5 h-4 w-px bg-brass" />
}

function VerticalFlow({ steps }: { steps: FlowStep[] }) {
  return (
    <ol>
      {steps.map((s, i) => (
        <li key={s.label}>
          {i > 0 && <Connector />}
          {s.parallel ? (
            <div className="border border-dashed border-brass p-2.5">
              <p className="label mb-2">Run in parallel</p>
              <div className="grid gap-2 sm:grid-cols-2">
                {s.parallel.map((p) => (
                  <Node key={p.label} n={p} />
                ))}
              </div>
            </div>
          ) : s.branch ? (
            <div className="border border-dashed border-brass p-2.5">
              <p className="label mb-2">Decision</p>
              <div className="grid items-center gap-2 sm:grid-cols-[1fr_auto_1fr]">
                <Node n={s.branch[0]} accent />
                <span className="font-mono text-xs text-muted sm:px-1">OR</span>
                <Node n={s.branch[1]} accent />
              </div>
            </div>
          ) : (
            <Node n={s} />
          )}
        </li>
      ))}
    </ol>
  )
}

function WrapFlow({ steps }: { steps: FlowStep[] }) {
  return (
    <ol className="flex flex-wrap items-stretch gap-x-1.5 gap-y-2">
      {steps.map((s, i) => (
        <li key={s.label} className="flex items-center gap-1.5">
          <Node n={s} />
          {i < steps.length - 1 && <ArrowRight size={14} className="shrink-0 text-brass" aria-hidden />}
        </li>
      ))}
    </ol>
  )
}

function Layers({ layers }: { layers: { name: string; nodes: DNode[] }[] }) {
  return (
    <div>
      {layers.map((l, i) => (
        <div key={l.name}>
          {i > 0 && <ArrowDown size={14} className="my-1.5 ml-5 text-brass" aria-hidden />}
          <p className="label mb-1.5">{l.name}</p>
          <div className="grid gap-2" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(9.5rem, 1fr))' }}>
            {l.nodes.map((n) => (
              <Node key={n.label} n={n} />
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}

function HorizontalLayers({ layers }: { layers: { name: string; nodes: DNode[] }[] }) {
  return (
    <div className="flex flex-col gap-2 lg:flex-row lg:items-stretch">
      {layers.map((l, i) => (
        <div key={l.name} className="contents">
          {i > 0 && (
            <>
              <ArrowDown size={16} className="ml-5 text-brass lg:hidden" aria-hidden />
              <ArrowRight size={16} className="hidden shrink-0 self-center text-brass lg:block" aria-hidden />
            </>
          )}
          <div className="flex-1">
            <p className="label mb-1.5">{l.name}</p>
            <div className="space-y-2">
              {l.nodes.map((n) => (
                <Node key={n.label} n={n} />
              ))}
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}

export default function DiagramPanel({ d }: { d: Diagram }) {
  return (
    <figure role="img" aria-label={d.aria} className="border border-line bg-surface p-4 sm:p-5">
      <figcaption className="label mb-4 flex items-center gap-2">
        <span aria-hidden className="h-px w-4 bg-brass" /> {d.title}
      </figcaption>
      {d.kind === 'layers' ? d.wide ? <HorizontalLayers layers={d.layers} /> : <Layers layers={d.layers} /> : d.layout === 'vertical' ? <VerticalFlow steps={d.steps} /> : <WrapFlow steps={d.steps} />}
      {d.note && <p className="mt-4 border-t border-line pt-3 font-mono text-xs text-muted">{d.note}</p>}
    </figure>
  )
}
