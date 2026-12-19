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
    'I’m a Software Developer at Profinch Solutions. At work I build Spring Boot APIs, customise Oracle Banking screens and write PL/SQL. On my own I built SecurePay Core, a six-service payments platform, to work out what a payment should do when a service times out, a client retries or a change needs a second approver.',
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
    what: 'B.Tech in Engineering',
    where: 'National Institute of Technology, Warangal',
  },
  {
    when: '2019 – 2020',
    what: 'CBSE (Class XII)',
    where: 'Kendriya Vidyalaya No. 3, Bhopal',
  },
]

export const facts: string[] = [
  '5-star in SQL on HackerRank',
  '200+ DSA problems solved on LeetCode and other platforms',
]
