import { Link } from 'react-router-dom'
import { profile } from '@/data/profile'
import { trackEvent } from '@/lib/analytics'

export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div>
          <div className="footer__brand">{profile.name}</div>
          <p>{profile.role} · Enterprise FinTech · Backend Engineering</p>
        </div>
        <nav aria-label="Footer">
          <div className="label">Explore</div>
          <Link to="/#projects">Projects</Link>
          <Link to="/projects/securepay-core">SecurePay Core</Link>
          <Link to="/#skills">Expertise</Link>
          <Link to="/#resume">Resume</Link>
        </nav>
        <nav aria-label="Elsewhere">
          <div className="label">Elsewhere</div>
          <a href={profile.github} target="_blank" rel="noopener noreferrer" onClick={() => trackEvent("github_click", { location: "footer" })}>GitHub</a>
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" onClick={() => trackEvent("linkedin_click", { location: "footer" })}>LinkedIn</a>
          <a href={`mailto:${profile.email}`}>Email</a>
        </nav>
      </div>
      <div className="container footer__base">
        <span>© {new Date().getFullYear()} {profile.name}. Built with React, TypeScript and Vite.</span>
        <span>Project visuals are conceptual or synthetic. No client or employer confidential information.</span>
      </div>
    </footer>
  )
}
