import { usePageMeta } from '@/hooks/usePageMeta'
import { About } from '@/components/sections/About'
import { Contact } from '@/components/sections/Contact'
import { Experience } from '@/components/sections/Experience'
import { Hero } from '@/components/sections/Hero'
import { Notes } from '@/components/sections/Notes'
import { ResumeSection } from '@/components/sections/ResumeSection'
import { Projects } from '@/components/sections/Projects'
import { Skills } from '@/components/sections/Skills'

export default function Home() {
  usePageMeta(
    'Om Mishra | Software Developer | FinTech & Backend Engineering',
    'Explore the engineering portfolio of Om Mishra, a Software Developer working across enterprise FinTech, Oracle Banking, Java, Spring Boot, distributed systems, and backend engineering.',
  )
  return (
    <>
      <Hero />
      <About />
      <Experience />
      <Projects />
      <Skills />
      <ResumeSection />
      <Notes />
      <Contact />
    </>
  )
}
