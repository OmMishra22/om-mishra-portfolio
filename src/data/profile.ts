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
  heroHeadline: ['Building reliable software for', 'complex financial systems.'],
  heroDescription:
    'Backend Software Engineer at Profinch Solutions with 1.5+ years of experience building enterprise banking systems in Java, Spring Boot, and Oracle PL/SQL. Creator of SecurePay Core, a six-service payments platform designed for financial correctness.',
  siteUrl: 'https://om-mishra-portfolio-two.vercel.app',
}

export const snapshot = [
  { label: 'Experience', value: '1.5+ years · Profinch Solutions (full-time after 6-month internship)' },
  { label: 'Education', value: 'B.Tech, NIT Warangal (2021 – 2025)' },
  { label: 'Core Stack', value: 'Java 17 · Spring Boot 3 · Oracle PL/SQL · MySQL · Kafka · Docker' },
]

export const facts: string[] = [
  'Solved 200+ DSA problems across LeetCode and other coding platforms',
  '5-Star in SQL on HackerRank',
]
