import { usePageMeta } from '@/hooks/usePageMeta'
import { About } from '@/components/sections/About'
import { Contact } from '@/components/sections/Contact'
import { Experience } from '@/components/sections/Experience'
import { Hero } from '@/components/sections/Hero'
import { Projects } from '@/components/sections/Projects'
import { Skills } from '@/components/sections/Skills'

export default function Home() {
  usePageMeta(
    'Om Mishra | Backend & Java Software Engineer',
    'Om Mishra is a Backend / Java Software Engineer at Profinch Solutions (1.5+ years) building enterprise banking software with Java, Spring Boot, and Oracle. Creator of SecurePay Core.',
  )
  return (
    <>
      <Hero />
      <About />
      <Experience />
      <Projects />
      <Skills />
      <Contact />
    </>
  )
}
