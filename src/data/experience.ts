import type { ExperienceItem } from '@/types'

export const company = {
  name: 'Profinch Solutions Pvt. Ltd.',
  role: 'Software Developer',
  period: 'March 2025 – Present',
  note: 'Oracle Banking products (FLEXCUBE, Supply Chain Finance). Full-time after a 6-month internship.',
}

export const focus = ['Enterprise banking', 'Java · Spring Boot', 'Oracle · PL/SQL', 'WebLogic deployment']

/** From my resume. The figures in the second item are quoted as written there. */
export const responsibilities: ExperienceItem[] = [
  {
    title: 'REST APIs for banking transactions',
    tag: 'Built',
    body: 'I built Spring Boot REST APIs for high-volume transaction requests, integrated them with front-end services, and tested the flows with Postman.',
  },
  {
    title: 'Database-level validation',
    tag: 'Built',
    body: 'I wrote a validation layer in PL/SQL (procedures, triggers, packages) on Oracle Database. My resume reports about 35% fewer invalid transaction entries, about 25% lower validation latency and about 90% fewer repetitive tasks in one process.',
  },
  {
    title: 'UI customisation and deployment',
    tag: 'Customised',
    body: 'I extended base UI components and built and deployed customised WAR/EAR packages on Oracle WebLogic across SIT, UAT, Pre-Production and Production.',
  },
  {
    title: 'Banking workflows',
    tag: 'Implemented',
    body: 'I implemented Islamic banking and Supply Chain Finance workflows, and debugged configuration, deployment and integration issues along the way.',
  },
]

export const confidentialityNote =
  'Employer and client details are left out on purpose. I worked inside a larger team and platform, and I don’t claim ownership of the banking platform.'
