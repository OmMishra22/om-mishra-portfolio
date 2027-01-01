import { useEffect, useRef, useState } from 'react'
import { Pause, Play, RotateCcw, StepForward } from 'lucide-react'
import { scenarios, serviceName, simBalances, type SimStep } from '@/data/securepay'
import { ServiceDiagram } from '@/components/architecture/ServiceDiagram'
import { cx } from '@/lib/cx'

const label = (s: string) => s

export function TransactionSimulator() {
  const [si, setSi] = useState(0)
  const [step, setStep] = useState(-1) // -1 = not started
  const [playing, setPlaying] = useState(false)
  const timer = useRef<number>()
  const stage = useRef<HTMLDivElement>(null)
  const showStage = () => stage.current?.scrollIntoView({ block: 'nearest' })
  const sc = scenarios[si]
  const cur: SimStep | undefined = step >= 0 ? sc.steps[step] : undefined
  const done = step >= sc.steps.length - 1

  useEffect(() => {
    if (!playing) return
    if (done) { setPlaying(false); return }
    timer.current = window.setTimeout(() => setStep((s) => s + 1), 1500)
    return () => window.clearTimeout(timer.current)
  }, [playing, step, done])

  const reset = (nextScenario = si) => { setPlaying(false); setStep(-1); setSi(nextScenario) }
  const next = () => { showStage(); if (!done) setStep((s) => s + 1) }
  const play = () => { showStage(); if (done) setStep(-1); setPlaying(true); setStep((s) => (s < 0 || done ? 0 : s + 1)) }

  const a = cur?.a ?? sc.start?.a ?? simBalances.a
  const b = cur?.b ?? sc.start?.b ?? simBalances.b
  const state = cur?.state ?? 'IDLE'
  const log = cur ? sc.steps.slice(0, step + 1) : []

  return (
    <div className="sim">
      <div className="notice" role="note">
        <strong>Demonstration only.</strong>&nbsp;This runs entirely in your browser with mock data. No payments, servers or real accounts are involved.
      </div>
      <div className="sim__tabs" role="group" aria-label="Scenario">
        {scenarios.map((s, i) => (
          <button key={s.id} className={cx('chip', si === i && 'is-active')} aria-pressed={si === i} onClick={() => reset(i)}>{s.label}</button>
        ))}
      </div>
      <div className="sim__main">
        <div ref={stage} className="sim__stage">
          <div className="sim__ctrl">
            <button className="btn btn--sm btn--primary" onClick={playing ? () => setPlaying(false) : play}>
              {playing ? <Pause size={14} aria-hidden /> : <Play size={14} aria-hidden />} {playing ? 'Pause' : step < 0 ? 'Run scenario' : done ? 'Replay' : 'Resume'}
            </button>
            <button className="btn btn--sm" onClick={() => { setPlaying(false); next() }} disabled={done}><StepForward size={14} aria-hidden /> Step</button>
            <button className="btn btn--sm" onClick={() => reset()}><RotateCcw size={14} aria-hidden /> Reset</button>
          </div>
          <div className="sim-progress">
            <span className="mono">{step + 1} / {sc.steps.length}</span>
            <span key={step} className="selection">{cur ? serviceName(cur.service) + ' · ' + cur.result : sc.blurb}</span>
          </div>
          <ServiceDiagram active={cur?.nodes} bad={cur?.bad ? [cur.service] : []} label="Service interaction diagram for the selected scenario" />
          <div className="stepper" aria-hidden>
            {sc.steps.map((s, i) => (<i key={i} className={cx(i <= step && 'on', i <= step && s.bad && 'bad')} />))}
          </div>
        </div>

        <aside className="panel" aria-live="polite">
          <div className="sim__cols"><div>
          <div className="label">Transaction state</div>
          <div className="pill-state">
            {sc.states.map((s, i) => (
              <span key={s} style={{ display: 'contents' }}>
                {i > 0 && <span className="arrow" aria-hidden>→</span>}
                <span className={cx('st', stateClass(s, state, sc.states, cur))}>{label(s)}</span>
              </span>
            ))}
            {state === 'DUPLICATE' && <span className="st is-now ok">DUPLICATE RECOGNISED</span>}
          </div>
          {cur ? (
            <div className="kv" style={{ gap: 12 }}>
              <Row k="Current service" v={serviceName(cur.service)} />
              <Row k="Operation" v={cur.operation} />
              <Row k="Result" v={cur.result} tone={cur.bad ? 'bad' : cur.ok ? 'ok' : undefined} />
              <div><div className="label">What happened</div><p className="muted small" style={{ margin: 0 }}>{cur.explanation}</p></div>
            </div>
          ) : (
            <p className="muted small">Choose a scenario and run it, or step through one action at a time.</p>
          )}
          </div><div>
          <div className="balances" aria-label="Mock account balances" style={{ marginTop: 0 }}>
            <div className="bal"><div className="l">Sender (mock)</div><div key={a} className="v selection">{a.toFixed(2)}</div></div>
            <div className="bal"><div className="l">Receiver (mock)</div><div key={b} className="v selection">{b.toFixed(2)}</div></div>
          </div>
          <div className="log" aria-label="Event log">
            {log.length === 0 ? <div>idle</div> : log.map((s, i) => (
              <div key={i} className={s.bad ? 'bad' : s.ok ? 'ok' : ''}><span className="t">{String(i + 1).padStart(2, '0')}</span>{s.operation}: {s.result}</div>
            ))}
          </div>
          </div></div>
        </aside>
      </div>
    </div>
  )
}

function Row({ k, v, tone }: { k: string; v: string; tone?: 'ok' | 'bad' }) {
  return (
    <div>
      <div className="label">{k}</div>
      <div style={{ color: tone === 'bad' ? 'var(--bad)' : tone === 'ok' ? 'var(--ok)' : 'var(--text)', fontSize: 15 }}>{v}</div>
    </div>
  )
}

function stateClass(s: string, state: string, order: string[], cur?: SimStep): string {
  if (state === 'IDLE' || state === 'DUPLICATE') return state === 'DUPLICATE' ? 'is-done' : ''
  const i = order.indexOf(s)
  const j = order.indexOf(state)
  if (s === state) return cx('is-now', cur?.bad && 'bad', cur?.ok && 'ok')
  return i < j ? 'is-done' : ''
}
