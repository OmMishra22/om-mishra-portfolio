import { PaymentArt } from '@/components/sections/WorkArt'
import { Reveal } from '@/components/ui/Reveal'
import { ArrowDown, ArrowUpRight } from 'lucide-react'
import { usePageMeta } from '@/hooks/usePageMeta'
import { CaseStudyLayout, CsHero, CsSection, type TocItem } from '@/components/projects/CaseStudyLayout'
import { TransactionSimulator } from '@/components/projects/TransactionSimulator'
import { ArchitectureExplorer2, ChallengesSection, CorrectnessSection, EndpointsSection, LimitsSection, QualitySection, RunSection, SecuritySection } from '@/components/projects/SecurePaySections'
import { Accordion } from '@/components/ui/Accordion'
import { REPO_URL, glance, glanceStack } from '@/data/securepay'
import { trackEvent } from '@/lib/analytics'

const toc: TocItem[] = [
  { id: 'glance', label: 'In brief' },
  { id: 'simulator', label: 'Interactive simulator' },
  { id: 'architecture', label: 'Architecture' },
  { id: 'correctness', label: 'How it stays correct' },
  { id: 'decisions', label: 'Engineering decisions' },
  { id: 'reference', label: 'Reference & operations' },
]

export default function SecurePayPage() {
  usePageMeta(
    'SecurePay Core | Distributed Payments Platform | Om Mishra',
    'Case study: SecurePay Core, a six-service Spring Boot payments platform with a persistent Saga, a double-entry ledger, maker-checker approvals, an outbox to Kafka, reconciliation, observability and CI.',
    '/projects/securepay-core',
  )
  return (
    <>
      <CsHero
        crumb="SecurePay Core"
        category="BACKEND ENGINEERING · FINTECH · DISTRIBUTED SYSTEMS"
        title="SecurePay Core"
        lead="How six Spring Boot services keep payments consistent through retries, timeouts and concurrent transfers."
        visual={<div className="study-art" aria-hidden><PaymentArt /></div>}
        tags={
          <div className="tag-row">
            <a className="btn btn--primary btn--sm" href="#simulator">Try the simulator <ArrowDown size={15} aria-hidden /></a>
            <a className="btn btn--sm" href="#architecture">Architecture <ArrowDown size={15} aria-hidden /></a>
            <a
              className="btn btn--sm"
              href={REPO_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent('github_click', { location: 'securepay_case_study' })}
            >
              Source on GitHub <ArrowUpRight size={15} aria-hidden />
            </a>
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
          <p className="lead">
            Built to solve the hard failure modes of payment systems: a service times out, a client retries, concurrent requests race for the same balance, or a sensitive reversal requires a second approver.
          </p>
          <div className="metrics">
            {glance.map((g) => (<Reveal className="metric" key={g.l}><div className="v">{g.v}</div><div className="l">{g.l}</div></Reveal>))}
          </div>
          <ul className="tag-row" style={{ marginTop: 18 }} aria-label="Technology">
            {glanceStack.map((t) => (<li className="chip" key={t}>{t}</li>))}
          </ul>
          <p className="muted small" style={{ marginTop: 14 }}>All counts are verified directly from the repository source.</p>
        </CsSection>

        <CsSection id="simulator" title="Interactive payment lifecycle" lead="Step through five documented scenarios and watch the saga state, service calls, and balances evolve.">
          <TransactionSimulator />
        </CsSection>

        <CsSection id="architecture" title="Architecture" lead="One public nginx gateway routes requests to six Spring Boot services on a private Docker network. Kafka carries payment events.">
          <ArchitectureExplorer2 />
        </CsSection>

        <CsSection id="correctness" title="How it stays correct" lead="The 8-state saga machine and the database-enforced mechanisms underneath it.">
          <CorrectnessSection />
        </CsSection>

        <CsSection id="decisions" title="Engineering decisions" lead="Four concrete engineering problems encountered and how they were resolved.">
          <ChallengesSection />
        </CsSection>

        <CsSection id="reference" title="Reference & operations" lead="Expand any section below for the REST API surface, security layers, test suite, local setup, and scope boundaries.">
          <Accordion num="01" title="REST API & 81 endpoints">
            <EndpointsSection />
          </Accordion>
          <Accordion num="02" title="Security architecture (5 layers)">
            <SecuritySection />
          </Accordion>
          <Accordion num="03" title="Testing, CI & observability">
            <QualitySection />
          </Accordion>
          <Accordion num="04" title="Run it locally with Docker">
            <RunSection />
          </Accordion>
          <Accordion num="05" title="Scope boundaries & next steps">
            <LimitsSection />
          </Accordion>
        </CsSection>
      </CaseStudyLayout>
    </>
  )
}
