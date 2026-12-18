import { cx } from '@/lib/cx'

export interface FlowItem { label: string; tone?: 'bad' | 'ok' }

/** A compact, labelled sequence (stages or states). Rows render as separate lines. */
export function FlowStrip({ rows, caption }: { rows: FlowItem[][]; caption: string }) {
  return (
    <div className="flow" role="group" aria-label={caption}>
      <div className="flow__cap">{caption}</div>
      {rows.map((row, r) => (
        <ol className="flow__row" key={r}>
          {row.map((it) => (
            <li key={it.label} className={cx('flow__item', it.tone && `is-${it.tone}`)}>{it.label}</li>
          ))}
        </ol>
      ))}
    </div>
  )
}
