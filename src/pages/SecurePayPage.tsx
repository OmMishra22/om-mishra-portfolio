import { usePageMeta } from '@/hooks/usePageMeta'
import { CaseStudyLayout, CsHero, CsSection, type TocItem } from '@/components/projects/CaseStudyLayout'
import { TransactionSimulator } from '@/components/projects/TransactionSimulator'
import { ArchitectureExplorer2, ChallengesSection, CorrectnessSection, EndpointsSection, LimitsSection, QualitySection, RunSection, SecuritySection } from '@/components/projects/SecurePaySections'
import { REPO_URL, glance, glanceStack } from '@/data/securepay'
import { trackEvent } from '@/lib/analytics'

const toc: TocItem[] = [
  { id: 'glance', label: 'In brief' },
  { id: 'architecture', label: 'Architecture' },
  { id: 'simulator', label: 'Payment lifecycle' },
  { id: 'correctness', label: 'How it stays correct' },
  { id: 'api', label: 'REST API' },
  { id: 'security', label: 'Security' },
  { id: 'quality', label: 'Testing and operations' },
  { id: 'decisions', label: 'Engineering decisions' },
  { id: 'run', label: 'Run it' },
  { id: 'limits', label: 'Limits and next steps' },
]

export default function SecurePayPage() {
  usePageMeta('SecurePay Core | Distributed Payments Platform | Om Mishra', 'Case study: SecurePay Core, a six-service Spring Boot payments platform with a persistent Saga, a double-entry ledger, maker-checker approvals, an outbox to Kafka, reconciliation, observability and CI.', '/projects/securepay-core')
  return (
    <>
      <CsHero
        crumb="SecurePay Core"
        category="BACKEND ENGINEERING · FINTECH · DISTRIBUTED SYSTEMS"
        title="A payments platform built around financial correctness"
        lead="A six-service payments platform I built on my own: a double-entry ledger, idempotent payments, a persistent Saga with compensation, maker-checker approvals and an audit trail. It is a learning project. It connects to no real payment network and makes no certification claim."
        tags={
          <div className="tag-row">
            <span className="tag tag--accent">Independent project</span>
            <a className="tag" href={REPO_URL} target="_blank" rel="noopener noreferrer" onClick={() => trackEvent("github_click", { location: "securepay_case_study" })}>Source on GitHub ↗</a>
          </div>
        }
        meta={[
          { l: 'Language', v: 'Java 17' },
          { l: 'Framework', v: 'Spring Boot 3.5' },
          { l: 'Data', v: 'MySQL 8 · Kafka' },
          { l: 'Run', v: 'Docker Compose' },
        ]}
      />
      <CaseStudyLayout toc={toc}>
        <CsSection id="glance" title="In brief">
          <p className="lead">I built SecurePay Core to find out what a payment platform has to do when things go wrong: a service times out, a client retries, two requests spend the same money, a sensitive change needs a second person. This page shows how it behaves and where it stops.</p>
          <div className="metrics">
            {glance.map((g) => (<div className="metric" key={g.l}><div className="v">{g.v}</div><div className="l">{g.l}</div></div>))}
          </div>
          <ul className="tag-row" style={{ marginTop: 18 }} aria-label="Technology">{glanceStack.map((t) => (<li className="chip" key={t}>{t}</li>))}</ul>
          <p className="muted small" style={{ marginTop: 14 }}>All figures are counted from the repository. No throughput or scale numbers are claimed.</p>
        </CsSection>

        <CsSection id="architecture" title="Architecture" lead="One public gateway, six services with a database and user each, and Kafka for events.">
          <ArchitectureExplorer2 />
        </CsSection>

        <CsSection id="simulator" title="Payment lifecycle" lead="Five documented behaviours, scripted. Step through one and watch the state, the services involved and the mock balances change.">
          <TransactionSimulator />
        </CsSection>

        <CsSection id="correctness" title="How it stays correct" lead="The saga state machine, then the mechanisms underneath it.">
          <CorrectnessSection />
        </CsSection>

        <CsSection id="api" title="REST API" lead="69 endpoints across six services, counted from the controllers.">
          <EndpointsSection />
        </CsSection>

        <CsSection id="security" title="Security" lead="Five layers, each guarding a different boundary.">
          <SecuritySection />
        </CsSection>

        <CsSection id="quality" title="Testing and operations">
          <QualitySection />
        </CsSection>

        <CsSection id="decisions" title="Engineering decisions" lead="Four problems I ran into and what I did about them.">
          <ChallengesSection />
        </CsSection>

        <CsSection id="run" title="Run it" lead="One script, Docker only.">
          <RunSection />
        </CsSection>

        <CsSection id="limits" title="Limits and next steps" lead="What this does not claim, and what is not built yet.">
          <LimitsSection />
        </CsSection>
      </CaseStudyLayout>
    </>
  )
}
