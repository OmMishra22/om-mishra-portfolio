import { ArrowUpRight, Check, Lock } from 'lucide-react'
import { Link } from 'react-router-dom'
import { enterprise, projects } from '@/data/projects'
import { MiniArchitecture } from '@/components/architecture/MiniArchitecture'
import { Reveal } from '@/components/ui/Reveal'
import { Section } from '@/components/ui/Section'
import { trackEvent } from '@/lib/analytics'

export function Projects() {
  const p = projects[0]
  return (
    <Section
      id="projects" num="03" eyebrow="Projects" title="Projects."
      lead="One project I built on my own, with a full case study, and a short note on my work at Profinch."
    >
      <Reveal>
        <Link to={p.path} className="proj-card proj-card--flag" aria-label={`${p.name}: open case study`} onClick={() => trackEvent("securepay_case_study_open", { location: "projects_section" })}>
          <div className="proj-card__body">
            <div className="proj-card__cat">FEATURED · {p.category}</div>
            <h3>{p.name}</h3>
            <p className="proj-card__sub">{p.headline}</p>
            <p className="proj-card__desc">{p.description}</p>
            <ul className="proj-card__hl">
              {p.highlights.map((h) => (<li key={h}><Check size={16} aria-hidden /><span>{h}</span></li>))}
            </ul>
            <div className="proj-card__foot">
              <span className="tag">{p.ownership}</span>
              <span className="proj-card__go">Open the case study <ArrowUpRight size={16} aria-hidden /></span>
            </div>
          </div>
          <div className="proj-card__aside">
            <div className="label">Service topology</div>
            <MiniArchitecture />
          </div>
        </Link>
      </Reveal>

      <Reveal delay={0.05}>
        <div className="engage">
          <div className="engage__head"><span className="mono">{enterprise.label}</span><span className="tag"><Lock size={11} aria-hidden /> confidential</span></div>
          <h3>{enterprise.name}</h3>
          <p>{enterprise.summary}</p>
          <ul className="tag-row">{enterprise.chips.map((c) => (<li className="tag" key={c}>{c}</li>))}</ul>
          <p className="engage__note">{enterprise.note}</p>
        </div>
      </Reveal>

    </Section>
  )
}
