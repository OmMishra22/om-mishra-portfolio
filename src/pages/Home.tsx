import { usePageMeta } from '@/hooks/usePageMeta'
import { About } from '@/components/sections/About'
import { Contact } from '@/components/sections/Contact'
import { Experience } from '@/components/sections/Experience'
import { Hero } from '@/components/sections/Hero'
import { ResumeSection } from '@/components/sections/ResumeSection'
import { Projects } from '@/components/sections/Projects'
import { Skills } from '@/components/sections/Skills'

export default function Home() {
  usePageMeta(
    'Om Mishra | Software Developer | FinTech & Backend Engineering',
    'Om Mishra is a Software Developer at Profinch Solutions working on enterprise banking software with Java, Spring Boot and Oracle. Featured project: SecurePay Core, a six-service payments platform.',
  )
  return (
    <>
      <Hero />
      <About />
      <Experience />
      <Projects />
      <Skills />
      <ResumeSection />
      <Contact />
    </>
  )
}
