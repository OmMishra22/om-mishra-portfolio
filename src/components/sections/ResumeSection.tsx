import { Download, Eye, FileText } from 'lucide-react'
import { profile } from '@/data/profile'
import { useResume } from '@/components/resume/ResumeProvider'
import { Reveal } from '@/components/ui/Reveal'
import { Section } from '@/components/ui/Section'
import { trackEvent } from '@/lib/analytics'

export function ResumeSection() {
  const { open } = useResume()
  return (
    <Section id="resume" num="05" eyebrow="Resume" title="The full picture, in one page." lead="Preview it right here without leaving the site, or download the PDF.">
      <Reveal>
        <div className="resume-card">
          <div className="resume-card__doc" aria-hidden><FileText size={28} /></div>
          <div className="resume-card__meta">
            <div className="mono">Om-Mishra-Resume.pdf</div>
            <p className="muted small" style={{ margin: 0 }}>Software Developer · Enterprise FinTech · Backend Engineering</p>
          </div>
          <div className="resume-card__actions">
            <button className="btn btn--primary" onClick={open}><Eye size={16} aria-hidden /> Preview resume</button>
            <a className="btn" href={profile.resumeHref} download="Om-Mishra-Resume.pdf" onClick={() => trackEvent("resume_download", { location: "resume_section" })}><Download size={16} aria-hidden /> Download resume</a>
          </div>
        </div>
      </Reveal>
    </Section>
  )
}
