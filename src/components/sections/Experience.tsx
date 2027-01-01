import { GraduationCap } from 'lucide-react'
import { company, confidentialityNote, responsibilities } from '@/data/experience'
import { Reveal } from '@/components/ui/Reveal'
import { Accordion } from '@/components/ui/Accordion'

export function Experience() {
  return (
    <section className="container band" id="experience" aria-labelledby="experience-h">
      <h2 id="experience-h">Experience</h2>
      <Reveal className="career">
        <div id="about">
          <h3>{company.role}</h3>
          <p>{company.name}</p>
          <span className="muted">{company.period}</span>
          <p className="education"><GraduationCap size={19} /> B.Tech, NIT Warangal · 2025</p>
        </div>
        <div>
          <p className="muted">After a six-month internship, I joined Profinch full-time. I build banking workflows with Spring Boot and Oracle PL/SQL, from transaction validation to deployment.</p>
          <Accordion title="Responsibilities and results">
            {responsibilities.map(r => (
              <div key={r.title}>
                <h4>{r.title}</h4>
                <p>{r.body}</p>
              </div>
            ))}
            <p className="small muted">{confidentialityNote}</p>
          </Accordion>
        </div>
      </Reveal>
    </section>
  )
}
