import { Download, Github, Linkedin, Mail } from 'lucide-react'
import { profile } from '@/data/profile'

export function Contact() {
  return (
    <section id="contact" className="section" aria-labelledby="contact-h">
      <div className="container contact">
        <div className="eyebrow"><span className="num">07</span><span>Contact</span></div>
        <h2 id="contact-h">Let’s build something meaningful.</h2>
        <p className="section-lead" style={{ marginBottom: 0 }}>
          I’m interested in solving complex engineering problems, building reliable backend systems, and contributing to technology-driven products.
        </p>
        <div className="contact__links">
          <a className="btn btn--primary" href={`mailto:${profile.email}`}><Mail size={16} aria-hidden /> {profile.email}</a>
          <a className="btn" href={profile.linkedin} target="_blank" rel="noopener noreferrer"><Linkedin size={16} aria-hidden /> LinkedIn</a>
          <a className="btn" href={profile.github} target="_blank" rel="noopener noreferrer"><Github size={16} aria-hidden /> GitHub</a>
          <a className="btn" href={profile.resumeHref} download><Download size={16} aria-hidden /> Resume (PDF)</a>
        </div>
      </div>
    </section>
  )
}
