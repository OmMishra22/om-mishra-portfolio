import { CheckCircle2 } from 'lucide-react'
import { Link } from 'react-router-dom'
import { facts } from '@/data/profile'
import { Reveal } from '@/components/ui/Reveal'
import { Section } from '@/components/ui/Section'

export function About() {
  return (
    <Section id="about" num="01" eyebrow="About" title="Backend engineering on real banking systems.">
      <div className="about-grid">
        <Reveal>
          <p className="about-lead">
            I'm a Software Developer at <strong>Profinch Solutions</strong> (since March 2025), working on enterprise banking software. I graduated with a B.Tech in Engineering from <strong>NIT Warangal</strong> in 2025.
          </p>
          <p>
            Day to day that means Spring Boot REST APIs, Oracle JET screens, PL/SQL on Oracle Database, and WAR/EAR builds deployed to WebLogic across SIT, UAT, Pre-Production and Production.
          </p>
          <p>
            I like following one action through the whole system: the screen, the API, the workflow, the database row. <strong>SecurePay Core</strong> is where I applied that to payments, on my own time.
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
    </Section>
  )
}
