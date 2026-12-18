import { idempotency, sagaTopics } from '@/data/securepay'
import { Accordion } from '@/components/ui/Accordion'
import { Notice } from '@/components/ui/Notice'

/** Saga state machine, mirroring TransactionState.java in payment-service. */
export function StateMachine() {
  const w = 134
  const X = (i: number) => 10 + i * 156
  const box = (x: number, y: number, t: string, tone: string, bw = w) => (
    <g key={t}>
      <rect x={x} y={y} width={bw} height="44" rx="8" fill="#101827" stroke={tone} strokeWidth="1.4" />
      <text x={x + bw / 2} y={y + 27} textAnchor="middle" fill="#f5f7fa" fontSize="10" fontFamily="JetBrains Mono, monospace">{t}</text>
    </g>
  )
  const arrow = (d: string, c = '#3a4c70') => <path d={d} fill="none" stroke={c} strokeWidth="1.5" markerEnd="url(#ah)" />
  const top = ['INITIATED', 'POSTING', 'COMPLETED', 'COMPENSATION_PENDING', 'COMPENSATING', 'REVERSED']
  const tones = ['#4f8cff', '#4f8cff', '#16b886', '#e3a64a', '#e3a64a', '#25c6da']
  return (
    <div className="seq card" style={{ padding: 18 }}>
      <svg viewBox="0 0 940 262" role="img" aria-label="Saga state machine. Main path: INITIATED, POSTING, COMPLETED, COMPENSATION_PENDING, COMPENSATING, REVERSED. A confirmed ledger refusal ends in FAILED. An unconfirmed outcome after bounded retries ends in MANUAL_REVIEW.">
        <defs>
          <marker id="ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="#6b7b92" /></marker>
        </defs>
        {top.map((t, i) => box(X(i), 24, t, tones[i]))}
        {top.slice(0, -1).map((_, i) => arrow(`M${X(i) + w} 46 H${X(i + 1)}`))}
        {box(10, 176, 'FAILED', '#e5646e', 134)}
        {arrow('M77 68 V176', '#e5646e')}
        {arrow('M190 68 V198 H144', '#e5646e')}
        <text x="86" y="124" fill="#e5646e" fontSize="10" fontFamily="JetBrains Mono, monospace">refused</text>
        <text x="198" y="150" fill="#e5646e" fontSize="10" fontFamily="JetBrains Mono, monospace">ledger confirmed</text>
        <text x="198" y="163" fill="#e5646e" fontSize="10" fontFamily="JetBrains Mono, monospace">it posted nothing</text>
        {box(440, 176, 'MANUAL_REVIEW', '#e3a64a', 200)}
        <path d="M233 68 V118 H695 V68" fill="none" stroke="#e3a64a" strokeWidth="1.3" strokeDasharray="5 4" />
        <path d="M545 68 V118" fill="none" stroke="#e3a64a" strokeWidth="1.3" strokeDasharray="5 4" />
        {arrow('M540 118 V176', '#e3a64a')}
        <text x="520" y="138" textAnchor="end" fill="#e3a64a" fontSize="10" fontFamily="JetBrains Mono, monospace">unconfirmed outcome after</text><text x="520" y="151" textAnchor="end" fill="#e3a64a" fontSize="10" fontFamily="JetBrains Mono, monospace">bounded retries, never FAILED</text>
        <text x="540" y="236" textAnchor="middle" fill="#9ba9bb" fontSize="10" fontFamily="JetBrains Mono, monospace">an operator retries the step or records what the ledger shows</text>
      </svg>
    </div>
  )
}

export function SagaSection() {
  return (
    <div>
      <StateMachine />
      <p className="muted small" style={{ margin: '10px 2px 24px' }}>Eight states, with transitions enforced in the enum itself rather than edited freely. The top row is the main path; a reversal is a separate, approved path from COMPLETED, not an automatic rollback.</p>
      {sagaTopics.map((t, i) => (
        <Accordion key={t.id} num={`0${i + 1}`} title={t.title} defaultOpen={i === 0}>
          <div className="acc__grid"><div className="full"><ul>{t.body.map((b) => (<li key={b}>{b}</li>))}</ul></div></div>
        </Accordion>
      ))}
      <div className="card" style={{ marginTop: 28 }}>
        <div className="label">Idempotent processing</div>
        <p style={{ color: 'var(--muted)' }}>{idempotency.summary}</p>
        <ol style={{ margin: "0 0 14px", paddingLeft: 20, listStyle: "decimal", color: 'var(--muted)' }}>{idempotency.flow.map((f) => (<li key={f} style={{ marginBottom: 4 }}>{f}</li>))}</ol>
        <Notice>{idempotency.caveat}</Notice>
      </div>
    </div>
  )
}
