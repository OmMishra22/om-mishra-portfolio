import { usePageMeta } from '@/hooks/usePageMeta'
import { CaseStudyLayout, CsHero, CsSection, type TocItem } from '@/components/projects/CaseStudyLayout'
import { TransactionSimulator } from '@/components/projects/TransactionSimulator'
import { SagaSection } from '@/components/projects/SagaSection'
import { ApiSection, ArchitectureExplorer2, ChallengesSection, ControlsSection, LedgerSection, OutcomesSection, QualitySection, RunSection, SecuritySection, StackSection } from '@/components/projects/SecurePaySections'
import { REPO_URL, glance } from '@/data/securepay'
import { FlowStrip } from '@/components/ui/FlowStrip'

const toc: TocItem[] = [
  { id: 'glance', label: 'At a glance' },
  { id: 'problem', label: 'The problem' },
  { id: 'architecture', label: 'Architecture' },
  { id: 'simulator', label: 'Payment lifecycle' },
  { id: 'saga', label: 'Saga and idempotency' },
  { id: 'ledger', label: 'The ledger' },
  { id: 'controls', label: 'Approvals, events, audit' },
  { id: 'security', label: 'Security' },
  { id: 'quality', label: 'Testing and operations' },
  { id: 'stack', label: 'Technology stack' },
  { id: 'challenges', label: 'Engineering challenges' },
  { id: 'api', label: 'API showcase' },
  { id: 'run', label: 'Run it locally' },
  { id: 'outcomes', label: 'Outcomes and next steps' },
]

export default function SecurePayPage() {
  usePageMeta('SecurePay Core | Distributed Payments Platform | Om Mishra', 'Case study: SecurePay Core, a six-service Spring Boot payments platform with a persistent Saga, a double-entry ledger, maker-checker approvals, an outbox to Kafka, reconciliation, observability and CI.')
  return (
    <>
      <CsHero
        crumb="SecurePay Core"
        category="BACKEND ENGINEERING · FINTECH · DISTRIBUTED SYSTEMS"
        title="A payments platform built around financial correctness"
        lead="Six Spring Boot services, a React app and an nginx gateway, designed around a double-entry ledger, idempotent payments, a persistent Saga with compensation, maker-checker approvals and full auditability. It is a portfolio and learning project: it connects to no real payment network and makes no certification claim."
        tags={
          <div className="tag-row">
            <span className="tag tag--accent">Independent project</span>
            <a className="tag" href={REPO_URL} target="_blank" rel="noopener noreferrer">Source on GitHub ↗</a>
          </div>
        }
        visual={<FlowStrip caption="Saga states" rows={[[{ label: 'INITIATED' }, { label: 'POSTING' }, { label: 'COMPLETED', tone: 'ok' }, { label: 'COMPENSATION_PENDING' }, { label: 'COMPENSATING' }, { label: 'REVERSED' }], [{ label: 'FAILED', tone: 'bad' }, { label: 'MANUAL_REVIEW' }]]} />}
        meta={[
          { l: 'Language', v: 'Java 17' },
          { l: 'Framework', v: 'Spring Boot 3.5' },
          { l: 'Data', v: 'MySQL 8 · Kafka' },
          { l: 'Run', v: 'Docker Compose' },
        ]}
      />
      <CaseStudyLayout toc={toc}>
        <CsSection id="glance" title="At a glance" lead="Coordinate a payment reliably through explicit state, compensating actions, retry safety and controlled access, and prove it with tests.">
          <div className="metrics">
            {glance.map((g) => (<div className="metric" key={g.l}><div className="v">{g.v}</div><div className="l">{g.l}</div></div>))}
          </div>
          <p className="muted small" style={{ marginTop: 14 }}>These are counts from the repository. No throughput or scale figures are claimed.</p>
        </CsSection>

        <CsSection id="problem" title="The problem" lead="A sender is debited, but the receiver is not credited, or the response is lost. What happens next?">
          <div className="grid grid-2">
            <div className="card"><h3>Why it’s hard</h3><p className="muted">A payment spans independently deployed services. Each commits its own change, so there is no single transaction to roll back when a later step fails, and a timeout does not say whether the step happened.</p></div>
            <div className="card"><h3>Why it’s also about retries and people</h3><p className="muted">Clients retry after lost responses, requests arrive in parallel, and sensitive changes need a second person. Each of these has to be safe by construction.</p></div>
          </div>
          <div style={{ marginTop: 16 }} className="grid grid-3">
            <div className="card"><h3>Ledger and Saga</h3><p className="muted small">One atomic journal for the money, and a persistent saga that resumes, retries and compensates.</p></div>
            <div className="card"><h3>Idempotency</h3><p className="muted small">Repeated requests are recognised by key and fingerprint instead of executed again.</p></div>
            <div className="card"><h3>Controls</h3><p className="muted small">Roles, ownership checks, maker-checker, reconciliation and an audit trail.</p></div>
          </div>
        </CsSection>

        <CsSection id="architecture" title="Architecture explorer" lead="One public gateway, six services each with its own database and user, and Kafka for events.">
          <ArchitectureExplorer2 />
        </CsSection>

        <CsSection id="simulator" title="Interactive payment lifecycle" lead="A scripted walk-through of five documented behaviours. Step through one and watch the state, the services involved and the mock balances change.">
          <TransactionSimulator />
        </CsSection>

        <CsSection id="saga" title="Saga pattern and idempotency" lead="The reasoning behind the design.">
          <SagaSection />
        </CsSection>

        <CsSection id="ledger" title="The ledger" lead="The ledger is the single source of financial truth; nothing else stores a balance.">
          <LedgerSection />
        </CsSection>

        <CsSection id="controls" title="Approvals, events and audit" lead="How sensitive changes, integration and verification work around the payment path.">
          <ControlsSection />
        </CsSection>

        <CsSection id="security" title="Security architecture" lead="Five layers, each protecting a different boundary, with the limits stated.">
          <SecuritySection />
        </CsSection>

        <CsSection id="quality" title="Testing and operations" lead="How I check that it works, and how it is observed.">
          <QualitySection />
        </CsSection>

        <CsSection id="stack" title="Technology stack">
          <StackSection />
        </CsSection>

        <CsSection id="challenges" title="Engineering challenges and solutions">
          <ChallengesSection />
        </CsSection>

        <CsSection id="api" title="API showcase">
          <ApiSection />
        </CsSection>

        <CsSection id="run" title="Run it locally" lead="Everything starts from one script. No Java or Node is needed.">
          <RunSection />
        </CsSection>

        <CsSection id="outcomes" title="Outcomes and next steps" lead="What exists, kept separate from what is only planned.">
          <OutcomesSection />
        </CsSection>
      </CaseStudyLayout>
    </>
  )
}
