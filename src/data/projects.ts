import type { ProjectSummary } from '@/types'

/** Featured independent project (has its own case-study page). */
export const projects: ProjectSummary[] = [
  {
    slug: 'securepay-core',
    path: '/projects/securepay-core',
    name: 'SecurePay Core',
    category: 'Backend Engineering · FinTech · Distributed Systems',
    headline: 'A payments platform built around financial correctness',
    description:
      'A digital banking and payments platform: six Spring Boot services, a React app and an nginx gateway, around a double-entry ledger, idempotent payments, a persistent Saga with compensation, maker-checker approvals and full auditability. It connects to no real payment network.',
    highlights: [
      'Persistent Saga with leases, bounded retries, compensation and a manual-review state',
      'Double-entry ledger: one balanced journal per transfer, immutable by database triggers',
      'JWT identity, role permissions, maker-checker, and an outbox to Kafka with an idempotent consumer',
      'Reconciliation, Prometheus and Grafana, and CI that runs an end-to-end suite on the full stack',
    ],
    flagship: true,
    ownership: 'Independent project · open source on GitHub · not a production system',
  },
]

/**
 * Office project: deliberately brief and generic. No client, architecture or implementation detail.
 * Keep it this short; the wording stays within what the resume already states.
 */
export const enterprise = {
  label: 'Professional engagement',
  name: 'Oracle Banking Supply Chain Finance (OBiSCF)',
  summary:
    'Contributed to an enterprise banking implementation at Profinch Solutions, working on application customisation, UI enhancements and deployment, with exposure to API and backend integration.',
  chips: ['Enterprise banking workflows', 'Application customisation', 'UI enhancements and deployment', 'API and backend integration exposure'],
  note: 'Client and implementation details are confidential and intentionally not shown.',
}

export const otherWork = {
  name: 'The Digital Campus',
  body: 'A relational database design for a campus portal: a normalised schema up to BCNF across 10+ interconnected tables, with 1:N and M:N relationships modelled through foreign keys.',
  entities: ['Students', 'Faculty', 'Courses', 'Assignments', 'Exams'],
}
