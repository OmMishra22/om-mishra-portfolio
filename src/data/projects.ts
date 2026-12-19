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
      'I built it to see how a payment should behave when services time out, clients retry and changes need approval. Six Spring Boot services, a React app and an nginx gateway; no real payment network is involved.',
    highlights: [
      'Persistent Saga with retries, compensation and a manual-review state',
      'Double-entry ledger, immutable by database triggers',
      '69 REST endpoints, maker-checker approvals, outbox to Kafka, CI with an end-to-end suite',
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

