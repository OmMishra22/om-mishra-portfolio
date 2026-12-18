/**
 * Engineering Notes: topic placeholders only.
 * No articles are claimed. To publish one, add `href` and set status to 'published'.
 */
export interface Note {
  title: string
  summary: string
  status: 'planned' | 'published'
  href?: string
}

export const notes: Note[] = [
  { title: 'Understanding Saga orchestration', summary: 'Why a coordinator plus compensating actions replaces a cross-service rollback, and where it still falls short.', status: 'planned' },
  { title: 'Designing reliable payment APIs', summary: 'Retries, idempotency and what a client can safely assume when a response is lost.', status: 'planned' },
  { title: 'Microservice communication boundaries', summary: 'Public gateway, internal trust and network isolation as separate layers.', status: 'planned' },
  { title: 'Database consistency in practice', summary: 'Local transactions, constraints and the limits of what a single database can guarantee.', status: 'planned' },
  { title: 'Reading an enterprise workflow', summary: 'Tracing a banking application from UI task to workflow outcome to persisted state.', status: 'planned' },
  { title: 'REST API design notes', summary: 'Naming, validation and error responses that make failures diagnosable.', status: 'planned' },
  { title: 'Containers for multi-service systems', summary: 'What Docker Compose solves for local reproducibility, and what it does not.', status: 'planned' },
  { title: 'System design fundamentals', summary: 'A running set of study notes on trade-offs rather than recipes.', status: 'planned' },
]
