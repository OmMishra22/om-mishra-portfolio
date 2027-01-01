import { useRef, useState } from 'react'
import { Check, Circle, ExternalLink, Lock } from 'lucide-react'
import {
  REPO_URL, apiExamples, challenges, endpointMethod, endpointStats, eventSteps, ledgerRules, ledgerSql, makerChecker, makerCheckerNote, notClaimed, observability, openItems,
  quality, reconciliation, roadmap, roles, runSteps, scripts, securityLayers, services, type ServiceId,
} from '@/data/securepay'
import { ServiceDiagram } from '@/components/architecture/ServiceDiagram'
import { Accordion } from '@/components/ui/Accordion'
import { CodeBlock } from '@/components/ui/CodeBlock'
import { Notice } from '@/components/ui/Notice'
import { SagaSection } from './SagaSection'

const exposureTag = { public: ['Public', 'tag--ok'], internal: ['Internal', 'tag--cyan'], external: ['External', 'tag--cyan'] } as const

export function ArchitectureExplorer2() {
  const [sel, setSel] = useState<ServiceId>('payment')
  const s = services.find((x) => x.id === sel)!
  const peers = services.filter((x) => s.talksTo.includes(x.id))
  const [label, cls] = exposureTag[s.exposure]
  const map = useRef<HTMLDivElement>(null)
  const summary = useRef<HTMLDivElement>(null)

  function pick(id: ServiceId) {
    setSel(id)
    // Keep the selection and its explanation in sight, even if only one
    // edge of the diagram was visible when the visitor tapped it.
    requestAnimationFrame(() => {
      const panel = summary.current
      const diagram = map.current
      if (!panel || !diagram) return
      const { top, bottom } = panel.getBoundingClientRect()
      const mapTop = diagram.getBoundingClientRect().top
      const inset = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop)
        + parseFloat(getComputedStyle(diagram).scrollMarginTop)
      if (top >= inset && bottom <= window.innerHeight - 8) return
      if (bottom - mapTop <= window.innerHeight - inset - 8) {
        diagram.scrollIntoView({ block: 'start' })
      } else {
        panel.scrollIntoView({ block: 'nearest' })
      }
    })
  }

  return (
    <div className="service-explorer">
      <div ref={map} className="service-map">
        <p>Select a component to explore its role</p>
        <ServiceDiagram picked={sel} onPick={pick} label="Interactive SecurePay Core architecture" />
      </div>
      <aside className="service-info">
        <div ref={summary} className="service-summary" aria-live="polite" aria-atomic="true">
          <div className="selection" key={s.id}>
            <div className="service-heading">
              <h3>{s.name}</h3>
              <span className={`tag ${cls}`}>{label}</span>
            </div>
            <p>{s.summary}</p>
            <div className="label">Role in a payment</div>
            <p>{s.role}</p>
          </div>
        </div>
        {peers.length > 0 && (
          <div className="connections">
            <div className="label">Talks to</div>
            <div className="tag-row">{peers.map(p => (
              <button className="chip" key={p.id} onClick={() => pick(p.id)}>{p.name}</button>
            ))}</div>
          </div>
        )}
        <details key={s.id} className="service-more">
          <summary>Responsibilities</summary>
          <div className="kv">
            <ul>{s.responsibilities.map(r => <li key={r}>{r}</li>)}</ul>
            {s.adr && <span className="mono tiny muted">{s.adr}</span>}
          </div>
        </details>
      </aside>
    </div>
  )
}

export function CorrectnessSection() {
  return (
    <div>
      <SagaSection />
      <div className="label" style={{ margin: '32px 0 10px' }}>The mechanisms behind it</div>
      <Accordion num="A" title="Double-entry ledger">
        <div className="grid grid-3">
          {ledgerRules.map((r) => (<div className="card" key={r.t}><h4>{r.t}</h4><p className="muted small">{r.d}</p></div>))}
        </div>
        <div style={{ marginTop: 16 }}><CodeBlock label="From ledger-service: V1__double_entry_ledger.sql (abridged)" code={ledgerSql} /></div>
      </Accordion>
      <Accordion num="B" title="Maker-checker approvals">
        <div className="grid grid-3">
          {makerChecker.map((m) => (<div className="card" key={m.t}><h4>{m.t}</h4><p className="muted small">{m.d}</p></div>))}
        </div>
        <p className="muted small" style={{ margin: '12px 2px 0' }}>{makerCheckerNote}</p>
      </Accordion>
      <Accordion num="C" title="Events: outbox to Kafka">
        <ol className="steps">
          {eventSteps.map((e, i) => (<li key={e.t}><span className="steps__n">0{i + 1}</span><div><h4>{e.t}</h4><p>{e.d}</p></div></li>))}
        </ol>
      </Accordion>
      <Accordion num="D" title="Reconciliation">
        <div className="grid grid-2">
          {reconciliation.map((r) => (<div className="card" key={r.t}><h4>{r.t}</h4><p className="muted small">{r.d}</p></div>))}
        </div>
      </Accordion>
    </div>
  )
}

export function EndpointsSection() {
  return (
    <div>
      <div className="table-wrap" role="region" aria-label="REST endpoints by service" tabIndex={0}>
        <table className="ep">
          <thead><tr><th>Service</th><th>Endpoints</th><th>Via gateway</th><th>Internal only</th><th>What they cover</th></tr></thead>
          <tbody>
            {endpointStats.map((e) => (<tr key={e.service}><th scope="row">{e.service}</th><td>{e.total}</td><td>{e.gateway}</td><td>{e.internal}</td><td>{e.does}</td></tr>))}
            <tr className="ep__sum"><th scope="row">Total</th><td>{endpointStats.reduce((a, e) => a + e.total, 0)}</td><td>{endpointStats.reduce((a, e) => a + e.gateway, 0)}</td><td>{endpointStats.reduce((a, e) => a + e.internal, 0)}</td><td /></tr>
          </tbody>
        </table>
      </div>
      <p className="muted small" style={{ margin: '12px 2px 26px' }}><strong>How I counted.</strong> {endpointMethod}</p>
      <ApiSection />
    </div>
  )
}

export function SecuritySection() {
  return (
    <div>
      <div className="sec-layers">
        {securityLayers.map((l) => (
          <div className="sec-layer" key={l.n}>
            <div className="n"><Lock size={18} aria-hidden /></div>
            <div><h4>Layer {l.n}: {l.title}</h4><p>{l.body}</p></div>
          </div>
        ))}
      </div>
    </div>
  )
}

export function QualitySection() {
  return (
    <div className="grid grid-3">
      {quality.map((q) => (<div className="card" key={q.t}><h3>{q.t}</h3><p className="muted small">{q.d}</p></div>))}
      <div className="card">
        <h3>Observability</h3>
        <ul className="outcomes" style={{ marginTop: 8 }}>{observability.map((o) => (<li key={o}><Check size={16} aria-hidden />{o}</li>))}</ul>
      </div>
    </div>
  )
}

export function ChallengesSection() {
  return (
    <div>
      {challenges.map((c, i) => (
        <Accordion key={c.id} num={`0${i + 1}`} title={c.title} defaultOpen={i === 0}>
          <div className="acc__grid">
            <div><div className="label">Problem</div><p>{c.problem}</p></div>
            <div><div className="label">Engineering approach</div><p>{c.approach}</p></div>
            <div><div className="label">Technical trade-offs</div><ul>{c.tradeoffs.map((t) => (<li key={t}>{t}</li>))}</ul></div>
            <div><div className="label">Outcome</div><p>{c.outcome}</p></div>
            <div className="full"><div className="label">Lesson</div><p>{c.lessons}</p></div>
          </div>
        </Accordion>
      ))}
    </div>
  )
}

export function ApiSection() {
  const [sel, setSel] = useState(apiExamples[0].id)
  const cur = apiExamples.find((a) => a.id === sel)!
  return (
    <div>
      <div style={{ marginBottom: 18 }}>
        <Notice>Paths, headers and field names are taken from the project’s end-to-end suite. Responses are abridged to the fields shown; real responses carry more.</Notice>
      </div>
      <div className="api">
        <div className="api__list" role="group" aria-label="Example requests">
          {apiExamples.map((a) => (
            <button key={a.id} className="api__item" aria-pressed={sel === a.id} onClick={() => setSel(a.id)}>
              <span className="m">{a.method}</span><span className="p">{a.path}</span><span className="d">{a.title}</span>
            </button>
          ))}
        </div>
        <div>
          {cur.note && <p className="muted small" style={{ margin: '0 0 10px' }}>{cur.note}</p>}
          {cur.request && <CodeBlock label="Request body" code={cur.request} />}
          <CodeBlock label="Response (abridged)" code={cur.response} />
        </div>
      </div>
    </div>
  )
}

export function RunSection() {
  return (
    <div>
      <ol className="steps">
        {runSteps.map((e, i) => (<li key={e.t}><span className="steps__n">0{i + 1}</span><div><h4>{e.t}</h4><p>{e.d}</p></div></li>))}
      </ol>
      <div style={{ marginTop: 18 }}><Accordion title="Scripts and roles"><div className="grid grid-2" style={{ alignItems: 'start' }}>
        <div className="card">
          <h3>Scripts</h3>
          <dl className="defs">{scripts.map((s) => (<div key={s.n}><dt className="mono">{s.n}</dt><dd>{s.d}</dd></div>))}</dl>
          <p className="muted small" style={{ margin: '10px 0 0' }}>Optional HTTPS mode: <span className="mono">-Https</span> / <span className="mono">--https</span> serves the gateway on 3443 with a self-signed certificate.</p>
        </div>
        <div className="card">
          <h3>Roles</h3>
          <dl className="defs">{roles.map((s) => (<div key={s.r}><dt className="mono">{s.r}</dt><dd>{s.d}</dd></div>))}</dl>
        </div>
      </div></Accordion></div>
      <p style={{ marginTop: 20 }}>
        <a className="btn" href={REPO_URL} target="_blank" rel="noopener noreferrer">View the repository <ExternalLink size={15} aria-hidden /></a>
      </p>
    </div>
  )
}

export function LimitsSection() {
  return (
    <div className="grid grid-3" style={{ alignItems: 'start' }}>
      <div className="card">
        <h3>Not claimed</h3>
        <ul className="road" style={{ gridTemplateColumns: 'minmax(0,1fr)', marginTop: 10 }}>{notClaimed.map((o) => (<li key={o}><Circle size={10} aria-hidden />{o}</li>))}</ul>
      </div>
      <div className="card">
        <h3>Known open items</h3>
        <p className="muted small">From the repository’s own security review.</p>
        <ul className="road" style={{ gridTemplateColumns: 'minmax(0,1fr)', marginTop: 10 }}>{openItems.map((o) => (<li key={o}><Circle size={10} aria-hidden />{o}</li>))}</ul>
      </div>
      <div className="card card--flat" style={{ borderStyle: 'dashed' }}>
        <h3>Next steps <span className="tag tag--warn" style={{ marginLeft: 8, verticalAlign: 'middle' }}>Not built yet</span></h3>
        <ul className="road" style={{ gridTemplateColumns: 'minmax(0,1fr)', marginTop: 14 }}>{roadmap.map((r) => (<li key={r}><Circle size={10} aria-hidden />{r}</li>))}</ul>
      </div>
    </div>
  )
}
