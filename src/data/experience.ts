import type { ExperienceItem } from '@/types'

export const company = {
  name: 'Profinch Solutions Pvt. Ltd.',
  role: 'Software Developer',
  period: 'March 2025 – Present · 1.5+ yrs total',
  note: 'Oracle Banking products (FLEXCUBE, Supply Chain Finance) · Full-time conversion after a 6-month internship.',
}

export const focus = ['Java · Spring Boot', 'Oracle Database · PL/SQL', 'Oracle WebLogic', 'Enterprise Banking']

export const responsibilities: ExperienceItem[] = [
  {
    title: 'Banking Transaction REST APIs',
    tag: 'Built',
    body: 'Built RESTful APIs in Java Spring Boot for high-volume banking transaction requests, integrated with front-end services, and validated end-to-end flows with Postman.',
  },
  {
    title: 'Oracle Database Validation Layer',
    tag: 'Optimised',
    body: 'Engineered a database-level validation layer using PL/SQL procedures, triggers, and packages on Oracle Database — reducing invalid transaction entries by ~35%, validation latency by ~25%, and repetitive manual tasks by ~90%.',
  },
  {
    title: 'UI Customisation & WebLogic Deployment',
    tag: 'Shipped',
    body: 'Extended base UI components and packaged/deployed customised WAR and EAR builds on Oracle WebLogic across SIT, UAT, Pre-Production, and Production environments.',
  },
  {
    title: 'Islamic Banking & Supply Chain Finance Workflows',
    tag: 'Implemented',
    body: 'Implemented Islamic banking and Supply Chain Finance workflows, resolving configuration, deployment, and cross-service integration issues.',
  },
]

export const confidentialityNote =
  'Client names and proprietary platform details are omitted for confidentiality.'
