import type { ProfileData, TimelineEntry } from '@/types'

/**
 * Single source of truth for personal details.
 * Edit this file to update links, contact details and hero copy.
 * Values come from the resume (links were read from the PDF's embedded hyperlinks).
 */
export const profile: ProfileData = {
  name: 'Om Mishra',
  role: 'Software Developer',
  company: 'Profinch Solutions Pvt. Ltd.',
  positioning: ['Software Developer', 'Enterprise FinTech', 'Backend Engineering', 'Distributed Systems'],
  email: 'Mishraom4321@gmail.com',
  github: 'https://github.com/OmMishra22',
  linkedin: 'https://www.linkedin.com/in/om-mishra-b487b6223',
  hackerrank: 'https://www.hackerrank.com/profile/mishraom4321',
  resumeHref: '/documents/Om-Mishra-Resume.pdf',
  heroHeadline: ['Building reliable software for', 'complex financial systems.'],
  heroDescription:
    'I’m a Software Developer working at the intersection of enterprise FinTech, backend engineering and distributed systems. I build and customise Spring Boot services, Oracle Banking UI components and PL/SQL logic, and I design payment workflows that stay consistent when parts of them fail.',
  // Replace once the site has a public domain (also update index.html, sitemap.xml, robots.txt).
  siteUrl: 'https://YOUR-DOMAIN.example',
}

export const timeline: TimelineEntry[] = [
  {
    when: 'Mar 2025 – Present',
    what: 'Software Developer',
    where: 'Profinch Solutions Pvt. Ltd. · Enterprise banking software. Joined via a 6-month internship, then moved to a full-time role.',
    current: true,
  },
  {
    when: '2021 – 2025',
    what: 'B.Tech, Civil Engineering',
    where: 'National Institute of Technology, Warangal',
  },
  {
    when: '2019 – 2020',
    what: 'CBSE (Class XII)',
    where: 'Kendriya Vidyalaya No. 3, Bhopal',
  },
]

export const facts: string[] = [
  '5-star rating in SQL on HackerRank',
  '150+ DSA problems solved across coding platforms',
  'Enterprise banking implementation work at Profinch, plus an independent six-service payments platform (SecurePay Core)',
]
