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
      'Six Spring Boot 3.5 microservices behind an nginx gateway with database-per-service isolation, designed around financial correctness under timeouts, retries, and concurrent load.',
    highlights: [
      '8-state persistent Saga orchestrator with DB-lease crash recovery, idempotency keys + SHA-256 request fingerprints, and maker-checker reversals',
      'Double-entry ledger (BigDecimal/DECIMAL) with ordered pessimistic locking against deadlocks, DB immutability triggers, and transactional outbox to Kafka (acks=all)',
      'Verified with 180+ backend tests (JUnit, Mockito, Testcontainers), full-stack CI, and Prometheus/Grafana profiling (traced ~240 ms latency to per-call BCrypt → constant-time SHA-256)',
    ],
    flagship: true,
    ownership: 'Independent architecture project · Open source on GitHub',
  },
]

export const securePayMetrics = [
  { v: '6', l: 'Microservices' },
  { v: '69', l: 'REST endpoints' },
  { v: '180+', l: 'Backend tests' },
  { v: '30', l: 'ADRs' },
]

export const securePayStack = [
  'Java 17',
  'Spring Boot 3.5',
  'Spring Security',
  'MySQL',
  'Kafka',
  'Flyway',
  'Docker Compose',
  'Prometheus / Grafana',
  'React / TypeScript',
]

export const enterprise = {
  label: 'Enterprise engagement',
  name: 'Oracle Banking Supply Chain Finance (OBiSCF)',
  summary:
    'Contributed to enterprise banking delivery at Profinch Solutions across application customisation, UI extensions, Oracle PL/SQL validation, and WebLogic deployments.',
  chips: ['FLEXCUBE & OBiSCF', 'Spring Boot APIs', 'Oracle PL/SQL', 'WebLogic WAR/EAR'],
  note: 'Client and proprietary implementation details are confidential.',
}
