import type { ReactNode } from 'react'

interface Props { id: string; num: string; eyebrow: string; title: string; lead?: ReactNode; children: ReactNode }

/** Editorial section: a sticky numbered rail on the left, content on the right. */
export function Section({ id, num, eyebrow, title, lead, children }: Props) {
  return (
    <section id={id} className="section" aria-labelledby={`${id}-h`}>
      <div className="container sec">
        <div className="sec__rail">
          <span className="n" aria-hidden>{num}</span>
          <span className="t">{eyebrow}</span>
        </div>
        <div className="sec__body">
          <h2 id={`${id}-h`} className="section-title">{title}</h2>
          {lead && <p className="section-lead">{lead}</p>}
          {children}
        </div>
      </div>
    </section>
  )
}
