import type { ReactNode } from 'react'

/** Keeps a diagram at a readable minimum width and lets it scroll sideways on narrow screens. */
export function DiagramScroll({ children, minWidth, label }: { children: ReactNode; minWidth: number; label: string }) {
  return (
    <div className="dscroll">
      <div className="dscroll__area" role="region" aria-label={`${label} (scrolls sideways on small screens)`} tabIndex={0}>
        <div style={{ minWidth }}>{children}</div>
      </div>
      <p className="dscroll__hint" aria-hidden>Scroll sideways to see the full diagram →</p>
    </div>
  )
}
