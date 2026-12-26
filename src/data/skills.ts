import type { SkillGroup } from '@/types'

/**
 * Grouped into 4 focused areas aligned with Backend / Java Software Engineering.
 * context:
 *  work     → used in professional work at Profinch Solutions
 *  project  → used in SecurePay Core
 *  familiar → working knowledge / learning
 */
export const skillGroups: SkillGroup[] = [
  {
    icon: 'server',
    title: 'Languages & Backend',
    blurb: 'Core Java ecosystem and API development.',
    items: [
      { name: 'Java 17', context: 'work' },
      { name: 'Spring Boot 3', context: 'work' },
      { name: 'Spring MVC', context: 'project' },
      { name: 'Spring Data JPA', context: 'project' },
      { name: 'Spring Security', context: 'project' },
      { name: 'Hibernate', context: 'project' },
      { name: 'RESTful APIs', context: 'work' },
      { name: 'Microservices', context: 'project' },
      { name: 'SQL / PL/SQL', context: 'work' },
      { name: 'TypeScript', context: 'project' },
      { name: 'Python', context: 'familiar' },
      { name: 'C++', context: 'familiar' },
    ],
  },
  {
    icon: 'database',
    title: 'Data & Messaging',
    blurb: 'Relational storage, migrations, and event streaming.',
    items: [
      { name: 'Oracle Database', context: 'work' },
      { name: 'MySQL', context: 'project' },
      { name: 'Apache Kafka', context: 'project' },
      { name: 'Transactional Outbox', context: 'project' },
      { name: 'Dead-Letter Topics', context: 'project' },
      { name: 'Flyway', context: 'project' },
    ],
  },
  {
    icon: 'network',
    title: 'Distributed Systems & Security',
    blurb: 'Consistency, fault tolerance, and access control.',
    items: [
      { name: 'Saga Pattern', context: 'project' },
      { name: 'Idempotency', context: 'project' },
      { name: 'Double-Entry Ledger', context: 'project' },
      { name: 'Transaction Management', context: 'project' },
      { name: 'Fault Tolerance', context: 'project' },
      { name: 'RS256 JWT & RBAC', context: 'project' },
      { name: 'System Design', context: 'familiar' },
    ],
  },
  {
    icon: 'container',
    title: 'DevOps, Testing & Observability',
    blurb: 'Packaging, CI/CD, verification, and monitoring.',
    items: [
      { name: 'Docker & Compose', context: 'project' },
      { name: 'GitHub Actions (CI)', context: 'project' },
      { name: 'Oracle WebLogic', context: 'work' },
      { name: 'Prometheus & Grafana', context: 'project' },
      { name: 'JUnit & Mockito', context: 'project' },
      { name: 'Testcontainers', context: 'project' },
      { name: 'Maven & Git', context: 'work' },
      { name: 'Postman & Linux', context: 'work' },
      { name: 'Kubernetes (learning)', context: 'familiar' },
    ],
  },
]

export const contextLabels = {
  work: 'Used in production work',
  project: 'Built with in SecurePay Core',
  familiar: 'Working knowledge / learning',
} as const
