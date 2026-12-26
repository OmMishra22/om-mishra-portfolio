import type { ProjectSummary } from '@/types'

/** Featured independent project (links to the full case-study page). */
export const projects: ProjectSummary[] = [
  {
    slug: 'securepay-core',
    path: '/projects/securepay-core',
    name: 'SecurePay Core',
    category: 'Backend Engineering · FinTech · Distributed Systems',
    headline: 'Digital Banking & Payments Platform',
    description:
      'Six Spring Boot 3.5 microservices behind an nginx gateway, built for financial correctness under timeouts, retries, and concurrent load.',
    highlights: [
      '8-state persistent Saga with DB-lease recovery, idempotency fingerprints, and maker-checker reversals',
      'Immutable double-entry ledger & saga audit (DB triggers), Kafka outbox with SASL/ACLs, and fail-closed session checks',
      '237 backend + 22 E2E tests in CI; Prometheus profiling traced ~240 ms latency to BCrypt → constant-time SHA-256',
    ],
    flagship: true,
    ownership: 'Independent architecture project · Open source on GitHub',
  },
]

export const securePayMetrics = [
  { v: '6', l: 'Microservices' },
  { v: '81', l: 'REST endpoints' },
  { v: '237', l: 'Backend tests' },
  { v: '22', l: 'E2E tests' },
]

export const securePayStack = [
  'Java 17',
  'Spring Boot 3.5',
  'MySQL',
  'Kafka',
  'Docker',
  'Prometheus / Grafana',
  'React / TypeScript',
]

export const enterprise = {
  label: 'Enterprise engagement',
  name: 'Oracle Banking Supply Chain Finance (OBiSCF)',
  summary:
    'Enterprise banking delivery at Profinch Solutions across Spring Boot APIs, Oracle PL/SQL validation, UI extensions, and WebLogic deployments.',
  chips: ['FLEXCUBE & OBiSCF', 'Spring Boot APIs', 'Oracle PL/SQL', 'WebLogic'],
  note: 'Client and proprietary implementation details are confidential.',
}
