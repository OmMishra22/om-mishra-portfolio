import { ArrowDown, ArrowUpRight, Github, Linkedin, Mail } from 'lucide-react'
import { Link } from 'react-router-dom'
import { profile } from '@/data/profile'
import { trackEvent } from '@/lib/analytics'
import { Reveal } from '@/components/ui/Reveal'
import { HeroVisual } from './HeroVisual'

export function Hero() {
  return (
    <section id="home" className="hero" aria-labelledby="intro">
      <div className="container hero__grid">
        <div className="intro">
          <Reveal><div className="kicker">Hello, I’m</div></Reveal>
          <Reveal delay={.05}>
            <h1 id="intro">{profile.name}<span>.</span></h1>
            <p className="role">{profile.heroHeadline}</p>
          </Reveal>
          <Reveal delay={.12}><p className="intro__copy">{profile.heroDescription}</p></Reveal>
          <Reveal delay={.18} className="intro__actions">
            <Link className="btn btn--primary" to="/#projects">View work <ArrowDown size={17} /></Link>
            <Link className="btn" to="/#contact">Get in touch <ArrowUpRight size={17} /></Link>
          </Reveal>
          <Reveal delay={.23} className="social">
            <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" onClick={() => trackEvent('github_click', { location: 'hero' })}><Github /></a>
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" onClick={() => trackEvent('linkedin_click', { location: 'hero' })}><Linkedin /></a>
            <a href={`mailto:${profile.email}`} aria-label="Email Om"><Mail /></a>
          </Reveal>
        </div>
        <HeroVisual />
      </div>
    </section>
  )
}
