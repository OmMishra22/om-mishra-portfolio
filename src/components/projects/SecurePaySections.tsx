import { useState } from 'react'
import { Check, Circle, ExternalLink, Lock } from 'lucide-react'
import {
  REPO_URL, apiExamples, challenges, eventSteps, ledgerRules, ledgerSql, makerChecker, makerCheckerNote, notClaimed, observability, openItems,
  outcomes, quality, reconciliation, roadmap, roles, runSteps, scripts, securityLayers, services, stack, type ServiceId,
} from '@/data/securepay'
import { ServiceDiagram } from '@/components/architecture/ServiceDiagram'
import { Accordion } from '@/components/ui/Accordion'
import { CodeBlock } from '@/components/ui/CodeBlock'
import { Notice } from '@/components/ui/Notice'

const exposureTag = { public: ['Public', 'tag--ok'], internal: ['Internal', 'tag--cyan'], external: ['External', 'tag--cyan'] } as const

export function ArchitectureExplorer2() {
  const [sel, setSel] = useState<ServiceId>('payment')
  const s = services.find((x) => x.id === sel)!
  const peers = services.filter((x) => s.talksTo.includes(x.id))
  const [label, cls] = exposureTag[s.exposure]
  return (
    <div className="explorer explorer--stack">
      <div className="card" style={{ padding: 14 }}>
        <ServiceDiagram picked={sel} active={[sel]} onPick={setSel} label="Interactive SecurePay Core architecture. Select a service." />
        <p className="muted tiny" style={{ margin: '8px 4px 0' }}>Select a service. Only the gateway is published to the host; the gateway also routes to the config and notification services; those edges are omitted to keep the diagram readable.</p>
      </div>
      <aside className="panel panel--cols" aria-live="polite">
        <div className="tag-row kind">
          <span className={`tag ${cls}`}>{label}</span>
          {s.adr && <span className="tag">{s.adr}</span>}
        </div>
        <h3>{s.name}</h3>
        <p className="muted" style={{ margin: '8px 0 16px' }}>{s.summary}</p>
        <div className="kv">
          <div><div className="label">Responsibilities</div><ul>{s.responsibilities.map((r) => (<li key={r}>{r}</li>))}</ul></div>
          {peers.length > 0 && (<div><div className="label">Talks to</div><div className="tag-row">{peers.map((p) => (<button className="chip" key={p.id} onClick={() => setSel(p.id)}>{p.name}</button>))}</div></div>)}
          <div><div className="label">Role in a payment</div><p className="muted small" style={{ margin: 0 }}>{s.role}</p></div>
        </div>
      </aside>
    </div>
  )
}

export function LedgerSection() {
  return (
    <div>
      <div className="grid grid-3">
        {ledgerRules.map((r) => (<div className="card" key={r.t}><h3>{r.t}</h3><p className="muted small">{r.d}</p></div>))}
      </div>
      <div style={{ marginTop: 18 }}>
        <CodeBlock label="From ledger-service: V1__double_entry_ledger.sql (abridged)" code={ledgerSql} />
      </div>
    </div>
  )
}

export function ControlsSection() {
  return (
    <div>
      <div className="label">Maker-checker</div>
      <div className="grid grid-3">
        {makerChecker.map((m) => (<div className="card" key={m.t}><h3>{m.t}</h3><p className="muted small">{m.d}</p></div>))}
      </div>
      <p className="muted small" style={{ margin: '12px 2px 28px' }}>{makerCheckerNote}</p>

      <div className="label">Events: transactional outbox to Kafka</div>
      <ol className="steps">
        {eventSteps.map((e, i) => (<li key={e.t}><span className="steps__n">0{i + 1}</span><div><h4>{e.t}</h4><p>{e.d}</p></div></li>))}
      </ol>

      <div className="label" style={{ marginTop: 28 }}>Reconciliation</div>
      <div className="grid grid-2">
        {reconciliation.map((r) => (<div className="card" key={r.t}><h3>{r.t}</h3><p className="muted small">{r.d}</p></div>))}
      </div>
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
      <div className="grid grid-2" style={{ marginTop: 20, alignItems: 'start' }}>
        <div className="card">
          <h3>Known open items</h3>
          <p className="muted small">Listed in the repository’s own security review, in priority order.</p>
          <ul className="road" style={{ gridTemplateColumns: 'minmax(0,1fr)', marginTop: 10 }}>
            {openItems.map((o) => (<li key={o}><Circle size={10} aria-hidden />{o}</li>))}
          </ul>
        </div>
        <div className="card">
          <h3>Not claimed</h3>
          <ul className="road" style={{ gridTemplateColumns: 'minmax(0,1fr)', marginTop: 10 }}>
            {notClaimed.map((o) => (<li key={o}><Circle size={10} aria-hidden />{o}</li>))}
          </ul>
        </div>
      </div>
    </div>
  )
}

export function StackSection() {
  return (
    <div className="stack">
      {stack.map((g) => (
        <div className="card" key={g.group}>
          <h4>{g.group}</h4>
          <div className="tag-row">{g.items.map((i) => (<span className="chip" key={i}>{i}</span>))}</div>
        </div>
      ))}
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
      <div className="grid grid-2" style={{ marginTop: 22, alignItems: 'start' }}>
        <div className="card">
          <h3>Scripts</h3>
          <dl className="defs">{scripts.map((s) => (<div key={s.n}><dt className="mono">{s.n}</dt><dd>{s.d}</dd></div>))}</dl>
          <p className="muted small" style={{ margin: '10px 0 0' }}>Optional HTTPS mode: <span className="mono">-Https</span> / <span className="mono">--https</span> serves the gateway on 3443 with a self-signed certificate.</p>
        </div>
        <div className="card">
          <h3>Roles</h3>
          <dl className="defs">{roles.map((s) => (<div key={s.r}><dt className="mono">{s.r}</dt><dd>{s.d}</dd></div>))}</dl>
        </div>
      </div>
      <p style={{ marginTop: 20 }}>
        <a className="btn" href={REPO_URL} target="_blank" rel="noopener noreferrer">View the repository <ExternalLink size={15} aria-hidden /></a>
      </p>
    </div>
  )
}

export function OutcomesSection() {
  return (
    <div className="grid grid-2" style={{ alignItems: 'start' }}>
      <div className="card">
        <h3>What it delivers</h3>
        <ul className="outcomes">{outcomes.map((o) => (<li key={o}><Check size={16} aria-hidden />{o}</li>))}</ul>
      </div>
      <div className="card card--flat" style={{ borderStyle: 'dashed' }}>
        <h3>Next steps <span className="tag tag--warn" style={{ marginLeft: 8, verticalAlign: 'middle' }}>Not built yet</span></h3>
        <ul className="road" style={{ marginTop: 14, gridTemplateColumns: 'minmax(0,1fr)' }}>
          {roadmap.map((r) => (<li key={r}><Circle size={10} aria-hidden />{r}</li>))}
        </ul>
      </div>
    </div>
  )
}
