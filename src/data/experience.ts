import type { ExperienceItem } from '@/types'

export const company = {
  name: 'Profinch Solutions Pvt. Ltd.',
  role: 'Software Developer',
  period: 'March 2025 – Present',
  note: 'Joined through a 6-month internship; moved to a full-time role afterwards (per resume).',
}

export const focus = ['FinTech domain', 'Enterprise application development', 'Banking product customisation', 'Backend and APIs', 'Deployment and debugging']

/** Resume-sourced responsibilities. Figures in the last item are quoted from the resume as written. */
export const responsibilities: ExperienceItem[] = [
  {
    title: 'Enterprise application development',
    tag: 'Developed',
    body: 'Developed RESTful APIs with Java Spring Boot for transaction-heavy enterprise flows, integrated with front-end services.',
  },
  {
    title: 'Database logic',
    tag: 'Developed',
    body: 'Wrote and revised PL/SQL stored procedures, triggers and packages used for high-volume batch processing.',
  },
  {
    title: 'UI customisation and deployment',
    tag: 'Customised',
    body: 'Implemented UI-level enhancements by extending base components, then built and deployed the customised WAR files across SIT, UAT and Pre-Production environments.',
  },
  {
    title: 'Testing and validation',
    tag: 'Validated',
    body: 'Tested and debugged APIs with Postman to verify data flow between services.',
  },
  {
    title: 'Data integrity and optimisation',
    tag: 'Developed',
    body: 'Built a database-level validation layer in PL/SQL (procedures and triggers). The resume reports about 35% fewer invalid transaction entries and about 25% better validation latency.',
  },
]

export const scope = [
  {
    title: 'Components I developed or customised',
    items: [
      'Oracle JET UI customisation with JavaScript and Knockout',
      'Spring Boot REST APIs',
      'PL/SQL procedures, triggers and packages',
      'Customised WAR builds',
    ],
  },
  {
    title: 'Systems I investigated',
    items: [
      'Workflow and task-flow behaviour',
      'Application data persistence',
      'Oracle database design and SQL',
      'WebLogic deployment issues',
    ],
  },
  {
    title: 'Integrations I worked with',
    items: [
      'REST API analysis and integration debugging',
      'Downstream banking integration points',
      'Workflow-based application processing',
      'Cross-environment deployment (SIT, UAT, Pre-Prod)',
    ],
  },
]

export const confidentialityNote =
  'Employer and client specifics (hostnames, environments, customer data, application references, source code) are deliberately left out. Anything shown on this site is conceptual or synthetic. I worked within a larger team and platform, and I do not claim ownership of the banking platform as a whole.'
