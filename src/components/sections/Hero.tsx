import { ArrowRight, Eye, Github, Linkedin } from 'lucide-react'
import { motion, useReducedMotion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { profile } from '@/data/profile'
import { useResume } from '@/components/resume/ResumeProvider'
import { HeroVisual } from './HeroVisual'

const proof = [
  { k: 'Role', v: 'Software Developer, Profinch Solutions', s: 'Since March 2025' },
  { k: 'Enterprise', v: 'Oracle Banking implementation', s: 'Customisation · UI · deployment' },
  { k: 'Independent', v: 'SecurePay Core', s: '6 services · Saga · ledger · Kafka' },
  { k: 'Stack', v: 'Java · Spring Boot · Oracle JET', s: 'SQL / PL/SQL · Docker' },
]

export function Hero() {
  const reduce = useReducedMotion()
  const { open } = useResume()
  const item = (i: number) =>
    reduce ? {} : { initial: { opacity: 0, y: 14 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.55, delay: 0.08 * i, ease: [0.22, 1, 0.36, 1] as const } }

  return (
    <section id="home" className="hero" aria-labelledby="hero-title">
      <div className="hero__glow" aria-hidden />
      <div className="container hero__grid">
        <div>
          <motion.p className="hero__intro" {...item(0)}>
            <span className="dot" aria-hidden /> Software engineering portfolio
          </motion.p>
          <motion.h1 id="hero-title" {...item(1)}>{profile.name}</motion.h1>
          <motion.p className="hero__role" {...item(2)}>{profile.role} <span>·</span> Enterprise FinTech <span>·</span> Backend Engineering</motion.p>
          <motion.p className="hero__statement" {...item(3)}>
            {profile.heroHeadline[0]} <em>{profile.heroHeadline[1]}</em>
          </motion.p>
          <motion.p className="hero__desc" {...item(4)}>{profile.heroDescription}</motion.p>
          <motion.div className="hero__actions" {...item(5)}>
            <Link className="btn btn--primary" to="/#projects">Explore my work <ArrowRight size={16} aria-hidden /></Link>
            <button className="btn" onClick={open}><Eye size={16} aria-hidden /> Preview resume</button>
          </motion.div>
          <motion.div className="hero__links" {...item(6)}>
            <a className="icon-link" href={profile.github} target="_blank" rel="noopener noreferrer"><Github size={18} aria-hidden /> GitHub</a>
            <a className="icon-link" href={profile.linkedin} target="_blank" rel="noopener noreferrer"><Linkedin size={18} aria-hidden /> LinkedIn</a>
          </motion.div>
        </div>
        <motion.div {...(reduce ? {} : { initial: { opacity: 0, y: 16 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.8, delay: 0.25 } })}>
          <HeroVisual />
        </motion.div>
      </div>
      <motion.dl className="container proof" aria-label="At a glance" {...(reduce ? {} : { initial: { opacity: 0 }, animate: { opacity: 1 }, transition: { duration: 0.6, delay: 0.8 } })}>
        {proof.map((p) => (<div key={p.k}><dt>{p.k}</dt><dd>{p.v}</dd><span>{p.s}</span></div>))}
      </motion.dl>
    </section>
  )
}
