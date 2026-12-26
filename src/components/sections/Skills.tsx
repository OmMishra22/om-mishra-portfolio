import { Code2, Container, Database, Landmark, Layers, Network, Server, Wrench, type LucideIcon } from 'lucide-react'
import { contextLabels, skillGroups } from '@/data/skills'
import { Reveal } from '@/components/ui/Reveal'
import { Section } from '@/components/ui/Section'

const icons: Record<string, LucideIcon> = { code: Code2, server: Server, layers: Layers, database: Database, network: Network, container: Container, wrench: Wrench, landmark: Landmark }

export function Skills() {
  return (
    <Section id="skills" num="04" eyebrow="Technical skills" title="Core backend stack." lead="Focused on Java, Spring Boot, databases, and distributed systems — tagged by where each skill is used.">
      <div className="legend" aria-label="Legend">
        {(Object.keys(contextLabels) as (keyof typeof contextLabels)[]).map((k) => (
          <span key={k}><i className={`dot dot--${k}`} aria-hidden />{contextLabels[k]}</span>
        ))}
      </div>
      <div className="skills">
        {skillGroups.map((g, i) => {
          const Icon = icons[g.icon] ?? Code2
          return (
            <Reveal key={g.title} delay={(i % 2) * 0.05}>
              <div className="skill-group">
                <div className="skill-group__head">
                  <span className="skill-group__icon" aria-hidden><Icon size={18} /></span>
                  <div><h3>{g.title}</h3><p>{g.blurb}</p></div>
                </div>
                <ul className="skill-list">
                  {g.items.map((s) => (
                    <li className="skill" key={s.name} title={contextLabels[s.context]}>
                      <i className={`dot dot--${s.context}`} aria-hidden />
                      {s.name}
                      <span className="sr-only"> ({contextLabels[s.context]})</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          )
        })}
      </div>
    </Section>
  )
}
