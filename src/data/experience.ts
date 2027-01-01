import type { ExperienceItem } from '@/types'

export const company = {
  name: 'Profinch Solutions Pvt. Ltd.',
  role: 'Software Developer',
  tenure: '1.5+ years · Profinch Solutions (full-time after 6-month internship)',
  period: 'March 2025 – Present',
  note: 'Oracle Banking (FLEXCUBE, Supply Chain Finance) · Full-time after 6-month internship.',
}

export const focus = ['Java · Spring Boot', 'Oracle · PL/SQL', 'WebLogic', 'Enterprise Banking']

export const responsibilities: ExperienceItem[] = [
  {
    title: 'Banking REST APIs',
    tag: 'Built',
    body: 'Built Spring Boot REST APIs for high-volume banking transactions, integrated with front-end services.',
  },
  {
    title: 'Oracle PL/SQL automation',
    tag: 'Optimised',
    body: 'QA measured ~35% fewer invalid entries after I added validation and synchronisation for repeated fields, and ~25% lower document processing latency after I added a database trigger. A separate package cut manual user setup from ten table operations to one call (~90% fewer steps).',
  },
  {
    title: 'UI & WebLogic Deployments',
    tag: 'Shipped',
    body: 'Extended base UI components and deployed customised WAR/EAR builds on Oracle WebLogic across SIT, UAT, Pre-Prod, and Prod.',
  },
  {
    title: 'Banking Workflows',
    tag: 'Implemented',
    body: 'Delivered Islamic banking and Supply Chain Finance workflows and resolved configuration and integration issues.',
  },
]

export const confidentialityNote =
  'Client names and proprietary platform details are omitted.'
