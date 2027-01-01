import { useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight, Container, Database, Network, Server } from 'lucide-react'
import { contextLabels, skillGroups } from '@/data/skills'
import { facts, profile } from '@/data/profile'
import { Reveal } from '@/components/ui/Reveal'

const icons = [Server, Database, Network, Container]
const labels = ['Backend', 'Data & messaging', 'Systems & security', 'DevOps & testing']

export function Skills() {
  const [selected, setSelected] = useState(0)
  const reduce = useReducedMotion()
  const group = skillGroups[selected]
  return (
    <section id="skills" className="container band" aria-labelledby="skills-h">
      <h2 id="skills-h">Technical skills</h2>
      <Reveal>
        <div role="group" aria-label="Skill category" className="filters">
          {skillGroups.map((g, i) => {
            const Icon = icons[i]
            return (
              <button key={g.title} aria-pressed={selected === i} onClick={() => setSelected(i)}>
                <Icon size={17} />{labels[i]}
              </button>
            )
          })}
        </div>
        <div aria-live="polite">
          <motion.ul className="skill-list" key={group.title} aria-label={group.title}
            initial={reduce ? false : { opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .22 }}>
            {group.items.map(s => (
              <li className="skill" key={s.name} title={contextLabels[s.context]}>
                <i className={`dot dot--${s.context}`} aria-hidden />
                {s.name}
                <span className="sr-only"> ({contextLabels[s.context]})</span>
              </li>
            ))}
          </motion.ul>
        </div>
        <div className="legend">
          {Object.entries(contextLabels).map(([k, text]) => (
            <span key={k}><i className={`dot dot--${k}`} aria-hidden />{text}</span>
          ))}
        </div>
        <p className="practice">{facts[0]} <span>·</span> <a href={profile.hackerrank} target="_blank" rel="noopener noreferrer">{facts[1]} <ArrowUpRight size={15} aria-hidden /></a></p>
      </Reveal>
    </section>
  )
}
