import { ArrowUpRight, Check, Github, Lock } from 'lucide-react'
import { Link } from 'react-router-dom'
import { enterprise, projects, securePayMetrics, securePayStack } from '@/data/projects'
import { REPO_URL } from '@/data/securepay'
import { Reveal } from '@/components/ui/Reveal'
import { Section } from '@/components/ui/Section'
import { trackEvent } from '@/lib/analytics'

export function Projects() {
  const p = projects[0]
  return (
    <Section
      id="projects"
      num="03"
      eyebrow="Projects"
      title="Featured work."
      lead="An open-source distributed payments platform with an interactive case study, plus a brief overview of my enterprise banking delivery."
    >
      <Reveal>
        <div className="proj-card proj-card--flag">
          <div className="proj-card__body">
            <div className="proj-card__cat">FLAGSHIP · {p.category}</div>
            <h3>{p.name}</h3>
            <p className="proj-card__sub">{p.headline}</p>
            <p className="proj-card__desc">{p.description}</p>
            <ul className="proj-card__hl">
              {p.highlights.map((h) => (<li key={h}><Check size={16} aria-hidden /><span>{h}</span></li>))}
            </ul>
            <div className="proj-card__foot">
              <Link
                to={p.path}
                className="btn btn--primary btn--sm"
                onClick={() => trackEvent('securepay_case_study_open', { location: 'projects_section' })}
              >
                Interactive case study <ArrowUpRight size={15} aria-hidden />
              </Link>
              <a
                className="btn btn--sm"
                href={REPO_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent('github_click', { location: 'projects_section' })}
              >
                <Github size={15} aria-hidden /> Source code
              </a>
            </div>
          </div>
          <div className="proj-card__aside">
            <div>
              <div className="label">By the numbers</div>
              <dl className="proj-metrics">
                {securePayMetrics.map((m) => (
                  <div key={m.l} className="proj-metrics__item">
                    <dt>{m.l}</dt>
                    <dd>{m.v}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <div>
              <div className="label">Stack</div>
              <ul className="tag-row" aria-label="SecurePay Core technology stack">
                {securePayStack.map((t) => (<li className="chip" key={t}>{t}</li>))}
              </ul>
            </div>
          </div>
        </div>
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
