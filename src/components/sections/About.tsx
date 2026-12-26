import { CheckCircle2 } from 'lucide-react'
import { facts, snapshot } from '@/data/profile'
import { Reveal } from '@/components/ui/Reveal'
import { Section } from '@/components/ui/Section'

export function About() {
  return (
    <Section id="about" num="01" eyebrow="About" title="Backend engineering on real banking systems.">
      <div className="about-grid">
        <Reveal>
          <p className="about-lead">
            I’m a Backend Software Engineer at <strong>Profinch Solutions</strong> (1.5+ years), building enterprise banking software on Java, Spring Boot, and Oracle Database. I graduated from <strong>NIT Warangal</strong> in 2025.
          </p>
          <p>
            I enjoy tracing a single financial transaction end to end — from API contract and workflow state to database locking and reconciliation. Outside of work, I apply those same reliability patterns to distributed payment systems.
          </p>
          <div className="facts">
            {facts.map((f) => (<div className="fact" key={f}><CheckCircle2 size={16} aria-hidden /><span>{f}</span></div>))}
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="about-aside">
            <div className="label">At a glance</div>
            <dl className="snapshot-list">
              {snapshot.map((item) => (
                <div key={item.label}>
                  <dt>{item.label}</dt>
                  <dd>{item.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </Reveal>
      </div>
    </Section>
  )
}
