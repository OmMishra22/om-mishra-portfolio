import type { ExperienceItem } from '@/types'

export const company = {
  name: 'Profinch Solutions Pvt. Ltd.',
  role: 'Software Developer',
  period: 'March 2025 – Present · 1.5+ yrs total',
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
    title: 'Oracle PL/SQL Validation',
    tag: 'Optimised',
    body: 'Engineered PL/SQL procedures, triggers, and packages — cutting invalid entries by ~35%, validation latency by ~25%, and manual tasks by ~90%.',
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
