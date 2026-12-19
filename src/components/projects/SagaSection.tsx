import { idempotency, sagaTopics } from '@/data/securepay'
import { DiagramScroll } from '@/components/ui/DiagramScroll'
import { Accordion } from '@/components/ui/Accordion'
import { Notice } from '@/components/ui/Notice'

/** Saga state machine, mirroring TransactionState.java in payment-service. */
export function StateMachine() {
  const w = 134
  const mono = 'IBM Plex Mono, monospace'
  const box = (x: number, y: number, t: string, tone: string, bw = w) => (
    <g key={t}>
      <rect x={x} y={y} width={bw} height="44" rx="8" fill="#101827" stroke={tone} strokeWidth="1.4" />
      <text x={x + bw / 2} y={y + 27} textAnchor="middle" fill="#f5f7fa" fontSize="10.5" fontFamily={mono}>{t}</text>
    </g>
  )
  const arrow = (d: string, c = '#3a4c70') => <path d={d} fill="none" stroke={c} strokeWidth="1.5" markerEnd="url(#ah)" />
  const label = (x: number, y: number, t: string, c: string, anchor: 'start' | 'end' | 'middle' = 'start') => (
    <text x={x} y={y} textAnchor={anchor} fill={c} fontSize="10.5" fontFamily={mono}>{t}</text>
  )
  return (
    <div className="card" style={{ padding: 18 }}>
      <DiagramScroll minWidth={760} label="Saga state machine">
        <svg viewBox="0 0 940 350" role="img" aria-label="Saga state machine. Normal payment: INITIATED, POSTING, COMPLETED. A ledger refusal ends in FAILED. A separate reversal path starts only from COMPLETED after an approved reversal request: COMPENSATION_PENDING, COMPENSATING, REVERSED. An unconfirmed outcome after bounded retries goes to MANUAL_REVIEW.">
          <defs>
            <marker id="ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="#6b7b92" /></marker>
          </defs>
          {label(10, 14, 'NORMAL PAYMENT', '#4f8cff')}
          {box(10, 56, 'INITIATED', '#4f8cff')}
          {box(190, 56, 'POSTING', '#4f8cff')}
          {box(370, 56, 'COMPLETED', '#16b886')}
          {arrow('M144 78 H190')}
          {arrow('M324 78 H370')}
          {box(790, 56, 'FAILED', '#e5646e')}
          <path d="M77 56 V30 H790" fill="none" stroke="#e5646e" strokeWidth="1.4" />
          <path d="M257 56 V30" fill="none" stroke="#e5646e" strokeWidth="1.4" />
          {arrow('M857 30 V56', '#e5646e')}
          {label(560, 22, 'refused: nothing was posted', '#e5646e', 'middle')}

          {label(10, 168, 'REVERSAL PATH, SEPARATE', '#e3a64a')}
          {label(10, 184, 'Starts only from COMPLETED', '#9ba9bb')}
          {arrow('M437 100 V176', '#e3a64a')}
          {label(447, 140, 'reversal requested by an operator,', '#e3a64a')}
          {label(447, 154, 'approved by a different person', '#e3a64a')}
          {box(370, 176, 'COMPENSATION_PENDING', '#e3a64a')}
          {box(550, 176, 'COMPENSATING', '#e3a64a')}
          {box(730, 176, 'REVERSED', '#25c6da')}
          {arrow('M504 198 H550')}
          {arrow('M684 198 H730')}

          {box(730, 280, 'MANUAL_REVIEW', '#e3a64a', 190)}
          <path d="M257 100 V302 H730" fill="none" stroke="#e3a64a" strokeWidth="1.3" strokeDasharray="5 4" markerEnd="url(#ah)" />
          <path d="M437 220 V302" fill="none" stroke="#e3a64a" strokeWidth="1.3" strokeDasharray="5 4" />
          <path d="M617 220 V302" fill="none" stroke="#e3a64a" strokeWidth="1.3" strokeDasharray="5 4" />
          {label(268, 322, 'unconfirmed after bounded retries: never FAILED, an operator decides', '#e3a64a')}
        </svg>
      </DiagramScroll>
    </div>
  )
}

export function SagaSection() {
  return (
    <div>
      <StateMachine />
      <p className="muted small" style={{ margin: '10px 2px 24px' }}>Eight states, with allowed transitions enforced in the enum itself. A normal payment never enters the reversal path; it starts only when a reversal is requested for a COMPLETED payment and approved by a second person.</p>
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
