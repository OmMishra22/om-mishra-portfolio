import type { ProfileData } from '@/types'

/**
 * Single source of truth for personal details, links, and hero copy.
 */
export const profile: ProfileData = {
  name: 'Om Mishra',
  role: 'Backend / Java Software Engineer',
  company: 'Profinch Solutions Pvt. Ltd.',
  positioning: ['Spring Boot', 'Microservices', 'Distributed Systems', 'FinTech'],
  email: 'mishraom4321@gmail.com',
  github: 'https://github.com/OmMishra22',
  linkedin: 'https://www.linkedin.com/in/om-mishra-b487b6223',
  hackerrank: 'https://www.hackerrank.com/profile/mishraom4321',
  resumeHref: '/documents/Om-Mishra-Resume.pdf',
  heroHeadline: 'Backend Engineer',
  heroDescription:
    'I build banking software at Profinch Solutions with Java, Spring Boot and Oracle. I also design distributed payment systems.',
  siteUrl: 'https://om-mishra-portfolio-two.vercel.app',
}

export const facts = ['200+ DSA problems solved', '5-star SQL on HackerRank']
