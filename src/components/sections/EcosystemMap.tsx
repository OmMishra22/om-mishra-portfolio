import { useReducedMotion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { cx } from '@/lib/cx'

interface N { label: string; sub: string; text: string; to: string; toLabel: string }

const nodes: N[] = [
  { label: 'Enterprise banking', sub: 'Oracle Banking · Oracle JET', text: 'Customising and deploying Oracle Banking application components at Profinch.', to: '/#projects', toLabel: 'Professional engagement' },
  { label: 'Backend services', sub: 'Java · Spring Boot · REST', text: 'REST APIs and service logic in Java and Spring Boot, in professional work and in SecurePay Core.', to: '/#skills', toLabel: 'Technical expertise' },
  { label: 'Workflow-based apps', sub: 'Plato · task flows', text: 'Working with workflow-driven application processing in enterprise banking software.', to: '/#experience', toLabel: 'Experience' },
  { label: 'Databases', sub: 'Oracle · MySQL · PL/SQL', text: 'Schema design, SQL investigation, and PL/SQL validation logic.', to: '/#experience', toLabel: 'Experience' },
  { label: 'Distributed payments', sub: 'Saga · idempotency', text: 'A persistent saga, double-entry ledger, idempotent payments and maker-checker across six services.', to: '/projects/securepay-core#simulator', toLabel: 'Payment lifecycle' },
  { label: 'Delivery and quality', sub: 'Docker · CI · tests', text: 'A multi-service stack started with one script, tested with Testcontainers and an end-to-end suite, and built on every change in CI.', to: '/projects/securepay-core#quality', toLabel: 'Testing and operations' },
]

export function EcosystemMap() {
  const [active, setActive] = useState(0)
  const [auto, setAuto] = useState(true)
  const reduce = useReducedMotion()

  useEffect(() => {
    if (!auto || reduce) return
    const t = window.setInterval(() => setActive((a) => (a + 1) % nodes.length), 4200)
    return () => window.clearInterval(t)
  }, [auto, reduce])

  const pick = (i: number) => { setAuto(false); setActive(i) }
  const cur = nodes[active]

  return (
    <div className="eco" onMouseEnter={() => setAuto(false)}>
      <div className="eco__head"><span>Where I work</span><span>{String(active + 1).padStart(2, '0')} / {String(nodes.length).padStart(2, '0')}</span></div>
      <ol className="smap" aria-label="Engineering areas">
        {nodes.map((n, i) => (
          <li key={n.label}>
            <button className={cx('smap__row', i === active && 'is-active')} aria-pressed={i === active} onClick={() => pick(i)} onFocus={() => pick(i)}>
              <span className="smap__i">{String(i + 1).padStart(2, '0')}</span>
              <span className="smap__l">{n.label}</span>
              <span className="smap__s">{n.sub}</span>
            </button>
          </li>
        ))}
      </ol>
      <div className="eco__detail" aria-live="polite">
        <p>{cur.text}</p>
        <Link to={cur.to}>{cur.toLabel} →</Link>
      </div>
    </div>
  )
}
