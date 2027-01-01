import { ArrowRight, Github } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Reveal } from '@/components/ui/Reveal'
import { projects } from '@/data/projects'
import { REPO_URL } from '@/data/securepay'
import { trackEvent } from '@/lib/analytics'
import { BankArt, PaymentArt } from './WorkArt'

export function Projects() {
  const project = projects[0]
  return (
    <section id="projects" className="container band" aria-labelledby="projects-h">
      <h2 id="projects-h">Featured work</h2>
      <div className="grid grid-2">
        <Reveal>
          <article className="work">
            <PaymentArt />
            <div className="type">Personal project</div>
            <h3>{project.name}</h3>
            <p>Six microservices that keep payments consistent through timeouts and retries.</p>
            <div className="work-links">
              <Link to={project.path} onClick={() => trackEvent('securepay_case_study_open', { location: 'projects_section' })}>
                View case study <ArrowRight size={17} />
              </Link>
              <a href={REPO_URL} target="_blank" rel="noopener noreferrer" aria-label="SecurePay source on GitHub"
                onClick={() => trackEvent('github_click', { location: 'projects_section' })}><Github size={18} /></a>
            </div>
          </article>
        </Reveal>
        <Reveal delay={.08}>
          <article className="work banking">
            <BankArt />
            <div className="type">At Profinch</div>
            <h3>Oracle Banking</h3>
            <p>APIs and database automation for supply chain finance and Islamic banking.</p>
            <div className="work-links">
              <Link to="/#experience">View experience <ArrowRight size={17} /></Link>
            </div>
          </article>
        </Reveal>
      </div>
    </section>
  )
}
