import { CheckCircle2 } from 'lucide-react'
import { Link } from 'react-router-dom'
import { facts, timeline } from '@/data/profile'
import { Reveal } from '@/components/ui/Reveal'
import { Section } from '@/components/ui/Section'
import { cx } from '@/lib/cx'
import { EcosystemMap } from './EcosystemMap'

export function About() {
  return (
    <Section id="about" num="01" eyebrow="About" title="Software engineering, learned on real banking systems.">
      <div className="about-grid">
        <Reveal>
          <p className="about-lead">
            B.Tech in Civil Engineering from <strong>NIT Warangal</strong> (2025). Since <strong>March 2025</strong>, a Software Developer at <strong>Profinch Solutions</strong> working on enterprise banking applications.
          </p>
          <p>
            In that work I write Spring Boot REST APIs, customise Oracle JET interfaces, write PL/SQL for validation and batch processing, and build and deploy customised WAR files across SIT, UAT and Pre-Production.
          </p>
          <p>
            I like following one business action through a whole system: UI component, API, workflow outcome, database row. That habit is why I built <strong>SecurePay Core</strong> independently, to work through consistency, retries, approvals and service boundaries in a distributed payments platform.
          </p>
          <div className="facts">
            {facts.map((f) => (<div className="fact" key={f}><CheckCircle2 size={16} aria-hidden /><span>{f}</span></div>))}
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="about-aside">
            <div className="label">Independent project</div>
            <h3>SecurePay Core</h3>
            <p>Six services, a ledger and a saga, built to study what “correct” means for money in a distributed system.</p>
            <ul className="about-aside__list">
              <li>Double-entry ledger, immutable by database triggers</li>
              <li>Idempotent payments and a persistent saga</li>
              <li>Maker-checker, reconciliation, audit</li>
              <li>CI, tests and a written security review</li>
            </ul>
            <Link to="/projects/securepay-core" className="proj-card__go">Open the case study →</Link>
          </div>
        </Reveal>
      </div>
      <div className="about-grid about-grid--2">
        <Reveal><EcosystemMap /></Reveal>
        <Reveal delay={0.1}>
          <div className="label">Career timeline</div>
          <div className="timeline">
            {timeline.map((t) => (
              <div key={t.what} className={cx('timeline__item', t.current && 'is-current')}>
                <div className="timeline__when">{t.when}</div>
                <div className="timeline__what">{t.what}</div>
                <div className="timeline__where">{t.where}</div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </Section>
  )
}
