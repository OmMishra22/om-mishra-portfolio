import { company, confidentialityNote, focus, responsibilities, scope } from '@/data/experience'
import { Reveal } from '@/components/ui/Reveal'
import { Section } from '@/components/ui/Section'
import { Notice } from '@/components/ui/Notice'

export function Experience() {
  return (
    <Section id="experience" num="02" eyebrow="Experience" title="Enterprise software engineering at Profinch.">
      <ol className="tl">
        <li className="tl__role">
          <div className="role">
            <h3>{company.role}</h3>
            <span>{company.name}</span>
            <span className="mono period">{company.period}</span>
          </div>
          <p className="muted small" style={{ margin: '8px 0 14px' }}>{company.note}</p>
          <ul className="tag-row" aria-label="Focus areas">{focus.map((f) => (<li key={f} className="tag tag--cyan">{f}</li>))}</ul>
        </li>
        {responsibilities.map((r) => (
          <li className="tl__item" key={r.title}>
            <Reveal>
              <div className="tl__head"><h4>{r.title}</h4>{r.tag && <span className="tag tag--accent">{r.tag}</span>}</div>
              <p>{r.body}</p>
            </Reveal>
          </li>
        ))}
      </ol>
      <div className="scope">
        {scope.map((s) => (
          <div className="scope__col" key={s.title}>
            <h4>{s.title}</h4>
            <ul>{s.items.map((i) => (<li key={i}>{i}</li>))}</ul>
          </div>
        ))}
      </div>
      <div style={{ marginTop: 32 }}><Notice>{confidentialityNote}</Notice></div>
    </Section>
  )
}
