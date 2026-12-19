import type { SkillGroup } from '@/types'

/**
 * context:
 *  work     → used in professional work
 *  project  → used in a personal project (SecurePay Core)
 *  familiar → on the resume / studied, not claimed as core to either
 * `icon` is a key into the icon map in components/sections/Skills.tsx.
 */
export const skillGroups: SkillGroup[] = [
  { icon: 'code', title: 'Programming languages', blurb: 'Languages I write day to day and study.', items: [
    { name: 'Java', context: 'work' }, { name: 'JavaScript', context: 'work' }, { name: 'SQL', context: 'work' }, { name: 'PL/SQL', context: 'work' },
    { name: 'TypeScript', context: 'project' }, { name: 'Python', context: 'familiar' }, { name: 'C++', context: 'familiar' } ] },
  { icon: 'server', title: 'Backend development', blurb: 'Service design and APIs.', items: [
    { name: 'REST / JSON APIs', context: 'work' }, { name: 'Microservices', context: 'project' }, { name: 'Node.js', context: 'familiar' } ] },
  { icon: 'layers', title: 'Frameworks', blurb: 'Application and UI frameworks.', items: [
    { name: 'Spring Boot', context: 'work' }, { name: 'Oracle JET', context: 'work' }, { name: 'Knockout.js', context: 'work' },
    { name: 'Spring MVC', context: 'project' }, { name: 'Spring Data JPA', context: 'project' }, { name: 'Spring Security', context: 'project' }, { name: 'JWT / RS256', context: 'project' },
    { name: 'React', context: 'project' }, { name: 'Hibernate', context: 'familiar' }, { name: 'Express.js', context: 'familiar' } ] },
  { icon: 'database', title: 'Databases', blurb: 'Relational design, SQL and database-side logic.', items: [
    { name: 'Oracle Database', context: 'work' }, { name: 'Relational modelling', context: 'work' }, { name: 'MySQL', context: 'project' }, { name: 'MongoDB', context: 'familiar' } ] },
  { icon: 'network', title: 'Messaging and distributed systems', blurb: 'How services coordinate and fail.', items: [
    { name: 'Saga orchestration', context: 'project' }, { name: 'Idempotency', context: 'project' }, { name: 'Workflow orchestration', context: 'work' },
    { name: 'Kafka', context: 'project' }, { name: 'Transactional outbox', context: 'project' }, { name: 'Maker-checker', context: 'project' }, { name: 'Netflix Eureka', context: 'familiar' }, { name: 'System design', context: 'familiar' } ] },
  { icon: 'container', title: 'DevOps and infrastructure', blurb: 'Build, package and deploy.', items: [
    { name: 'WAR deployment', context: 'work' }, { name: 'Oracle WebLogic', context: 'work' }, { name: 'Flyway', context: 'work' },
    { name: 'Docker', context: 'project' }, { name: 'Docker Compose', context: 'project' }, { name: 'GitHub Actions', context: 'project' }, { name: 'Prometheus / Grafana', context: 'project' }, { name: 'nginx', context: 'project' }, { name: 'Kubernetes (learning)', context: 'familiar' } ] },
  { icon: 'wrench', title: 'Developer tools', blurb: 'Day-to-day tooling.', items: [
    { name: 'Git / GitHub', context: 'work' }, { name: 'Postman', context: 'work' }, { name: 'Maven', context: 'project' }, { name: 'Testcontainers', context: 'project' }, { name: 'JUnit / Mockito', context: 'project' }, { name: 'Linux', context: 'familiar' }, { name: 'TypeScript / Vite', context: 'project' } ] },
  { icon: 'landmark', title: 'Enterprise banking technologies', blurb: 'Platforms from my work at Profinch.', items: [
    { name: 'Oracle Banking (OBSCF)', context: 'work' }, { name: 'Oracle FLEXCUBE', context: 'work' }, { name: 'OBMA / OBX', context: 'work' },
    { name: 'OBRH', context: 'work' }, { name: 'FCUBS CI', context: 'work' }, { name: 'Plato workflow', context: 'work' } ] },
]

export const contextLabels = {
  work: 'Used in professional work',
  project: 'Used in a personal project',
  familiar: 'Working knowledge / studied',
} as const
