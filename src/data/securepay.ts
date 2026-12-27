/* SecurePay Core: content model.
 * Source of truth: the public repository (github.com/OmMishra22/securepay-core): README, ARCHITECTURE_DECISIONS.md,
 * SECURITY_REVIEW.md, PROJECT_PROGRESS.md, the Flyway migrations, the services' code and the e2e suite.
 * The simulator is a scripted demonstration of documented behaviour, not a live system. */

export const REPO_URL = 'https://github.com/OmMishra22/securepay-core'

export type ServiceId = 'client' | 'gateway' | 'auth' | 'user' | 'payment' | 'ledger' | 'config' | 'kafka' | 'notification' | 'mysql'

export interface Service {
  id: ServiceId
  name: string
  exposure: 'public' | 'internal' | 'external'
  summary: string
  responsibilities: string[]
  talksTo: ServiceId[]
  role: string
  adr?: string
}

export const services: Service[] = [
  {
    id: 'client', name: 'Browser', exposure: 'external',
    summary: 'The React single-page app, or any API client, talking to one origin.',
    responsibilities: ['Customer, operator, finance, auditor and admin screens', 'Keeps the short-lived access token in memory only', 'Sends an Idempotency-Key with every payment'],
    talksTo: ['gateway'],
    role: 'Starts every payment, and retries it with the same key if a response is lost.',
  },
  {
    id: 'gateway', name: 'Gateway', exposure: 'public',
    summary: 'nginx: serves the SPA, enforces fail-closed session checks, and reverse-proxies an explicit allow-list of /api routes.',
    responsibilities: ['Same-origin SPA with strict CSP and security headers', 'Per-IP rate limits (sign-in and API)', 'Fail-closed /auth/session-check (~5 s revocation window for deactivated accounts)', 'Internal and service-to-service APIs are not routable from outside', 'Optional HTTPS mode with HSTS'],
    talksTo: ['auth', 'user', 'payment', 'config', 'notification'],
    role: 'Receives the request, checks session validity, applies limits, and forwards it to the owning service.',
    adr: 'ADR-021, ADR-030',
  },
  {
    id: 'auth', name: 'Auth service', exposure: 'internal',
    summary: 'Identity, roles, Google Sign-In, email verification, and the audit trail. Owns its own database.',
    responsibilities: ['RS256-signed JWT access tokens (10 minutes) verified via JWKS + /auth/session-check', 'Single-use rotating refresh tokens in an HttpOnly, SameSite=Strict cookie', 'Optional Google Sign-In (backend token verification, no auto account merging)', 'Bcrypt passwords, lockout, confirmed-address-only email verification, and append-only audit log'],
    talksTo: ['user'],
    role: 'Issues and validates the identity every other service checks. Only it holds the private signing key.',
    adr: 'ADR-012, ADR-027',
  },
  {
    id: 'user', name: 'User service', exposure: 'internal',
    summary: 'Customer accounts, the balance view, funding requests and the payment entry point.',
    responsibilities: ['Customer registration and profile', 'Payment entry: checks the caller owns the account, then calls the Payment service', 'Funding by approval: one person requests, a different person approves', 'Balance reads come from the ledger'],
    talksTo: ['payment', 'ledger'],
    role: 'Checks ownership and permission, then hands the payment to the saga.',
    adr: 'ADR-022, ADR-024',
  },
  {
    id: 'payment', name: 'Payment service', exposure: 'internal',
    summary: 'The Saga orchestrator. It owns the lifecycle of every payment.',
    responsibilities: ['Idempotent payment intake (key + request fingerprint)', 'Persistent saga with leases, retries and a recovery worker', 'Reversals through maker-checker approvals', 'Transactional outbox for events', 'Payments-versus-ledger reconciliation'],
    talksTo: ['ledger', 'config', 'kafka'],
    role: 'Persists state before each remote call, posts one journal to the ledger and compensates if needed.',
    adr: 'ADR-005, ADR-006, ADR-011, ADR-013',
  },
  {
    id: 'ledger', name: 'Ledger service', exposure: 'internal',
    summary: 'The single source of financial truth: a double-entry ledger.',
    responsibilities: ['One atomic, balanced journal per transfer', 'DECIMAL(19,4) money; BigDecimal in code', 'Immutable journals and entries (database triggers)', 'Reversals are new journals; nothing is edited or deleted', 'Statement and ledger-integrity reconciliation'],
    talksTo: [],
    role: 'Locks accounts in id order, checks funds under the lock and commits the journal.',
    adr: 'ADR-002, ADR-003, ADR-004, ADR-009',
  },
  {
    id: 'config', name: 'Config service', exposure: 'internal',
    summary: 'A parameter catalogue (limits, kill switch) with history, changed only through maker-checker.',
    responsibilities: ['Fixed catalogue of typed, range-checked keys', 'Change requests approved by a different person', 'Append-only history', 'Consumers cache and keep the last known good value'],
    talksTo: [],
    role: 'Supplies payment limits. If it is down, payments keep the last known policy; if none was ever loaded, new payments are refused.',
    adr: 'ADR-014',
  },
  {
    id: 'kafka', name: 'Kafka', exposure: 'internal',
    summary: 'Single-node KRaft broker carrying payment and funding events with SASL/PLAIN auth and per-service ACLs.',
    responsibilities: ['Outbox relay publishes with acks=all and an idempotent producer', 'Per-service SASL/PLAIN credentials and least-privilege topic ACLs (kafka-init)', 'Keyed by transaction id for ordering; dead-letter topic payments.events.DLT'],
    talksTo: ['notification'],
    role: 'Decouples notifications from the payment path: an outage cannot slow or fail a payment.',
    adr: 'ADR-016, ADR-017',
  },
  {
    id: 'notification', name: 'Notification service', exposure: 'internal',
    summary: 'Idempotent Kafka consumer powering the in-app inbox, staff work bell, and confirmed-only email alerts.',
    responsibilities: ['Deduplicates by event id in the same transaction as its effects', 'Commits offsets only after that transaction; parks poison messages on the DLT', 'Confirmed-address-only email delivery + Bcc email alerts to approvers on funding requests', 'Staff work-bell queue and read-only customer API with ownership checks'],
    talksTo: [],
    role: 'Turns payment and approval outcomes into in-app and email notifications, at-least-once but never twice.',
    adr: 'ADR-017',
  },
  {
    id: 'mysql', name: 'MySQL', exposure: 'internal',
    summary: 'One MySQL server, one schema and one least-privilege user per service, managed by Flyway.',
    responsibilities: ['A one-shot db-init container creates each schema and least-privilege user', 'Flyway owns schemas across all 6 services with Hibernate ddl-auto: validate', 'DB triggers enforce immutability on ledger journals, saga_events, and reconciliation tables'],
    talksTo: [],
    role: 'Database ownership and audit immutability are enforced by MySQL itself, not only by convention.',
    adr: 'ADR-025',
  },
]

export const serviceName = (id: ServiceId) => services.find((s) => s.id === id)?.name ?? id

/* ───────────── Saga states (from TransactionState.java) ───────────── */
export type TxState =
  | 'INITIATED' | 'POSTING' | 'COMPLETED' | 'FAILED'
  | 'COMPENSATION_PENDING' | 'COMPENSATING' | 'REVERSED' | 'MANUAL_REVIEW'

/* ───────────── Simulator ───────────── */
export interface SimStep {
  state: TxState | 'DUPLICATE'
  service: ServiceId
  nodes: ServiceId[]
  operation: string
  result: string
  explanation: string
  a: number
  b: number
  bad?: boolean
  ok?: boolean
}

export interface Scenario {
  id: string
  label: string
  blurb: string
  states: string[]
  start?: { a: number; b: number }
  steps: SimStep[]
}

const A0 = 1000
const B0 = 500
const AMT = 100

export const scenarios: Scenario[] = [
  {
    id: 'success',
    label: 'Successful payment',
    blurb: 'One request, one balanced journal, one event.',
    states: ['INITIATED', 'POSTING', 'COMPLETED'],
    steps: [
      { state: 'INITIATED', service: 'gateway', nodes: ['client', 'gateway', 'user'], operation: 'POST /api/users/{id}/payments', result: 'Routed with Idempotency-Key', explanation: 'The gateway rate-limits and routes only allow-listed paths. The user service checks the caller’s permission and that the account is theirs, then calls the payment service.', a: A0, b: B0 },
      { state: 'INITIATED', service: 'payment', nodes: ['user', 'payment', 'config'], operation: 'Check policy, create transaction', result: 'State = INITIATED', explanation: 'Limits and the kill switch come from config-service (cached, last known good). The key and a SHA-256 request fingerprint are stored, and INITIATED plus a saga event are committed before any remote call.', a: A0, b: B0 },
      { state: 'POSTING', service: 'ledger', nodes: ['payment', 'ledger'], operation: 'Post journal PAYMENT:{id}', result: 'Call in flight', explanation: 'Debit and credit are a single journal, so no observable state has only one leg. The saga holds a database lease so only one executor works on this payment.', a: A0, b: B0 },
      { state: 'COMPLETED', service: 'ledger', nodes: ['payment', 'ledger'], operation: `Commit journal (${AMT})`, result: 'Debit and credit committed', explanation: 'The ledger locks both accounts in id order, checks funds under the lock, and commits the balanced journal in one local transaction. COMPLETED and an outbox row are committed together.', a: A0 - AMT, b: B0 + AMT, ok: true },
      { state: 'COMPLETED', service: 'kafka', nodes: ['payment', 'kafka', 'notification'], operation: 'Outbox → payments.events', result: 'Notification stored once', explanation: 'The outbox relay publishes after the commit. The consumer records the event id in the same transaction as the notification, so a redelivery changes nothing.', a: A0 - AMT, b: B0 + AMT, ok: true },
    ],
  },
  {
    id: 'refused',
    label: 'Ledger refuses',
    blurb: 'Insufficient funds: a confirmed refusal, so nothing was posted.',
    states: ['INITIATED', 'POSTING', 'FAILED'],
    steps: [
      { state: 'INITIATED', service: 'payment', nodes: ['client', 'gateway', 'user', 'payment'], operation: 'Create transaction', result: 'State = INITIATED', explanation: 'Same entry path as before: authenticated, ownership checked, recorded as INITIATED.', a: A0, b: B0 },
      { state: 'POSTING', service: 'ledger', nodes: ['payment', 'ledger'], operation: 'Post journal (amount > balance)', result: 'Rejected: insufficient funds', explanation: 'The funds check happens under the account lock, so a concurrent payment cannot slip past it. The ledger answers with an explicit refusal.', a: A0, b: B0, bad: true },
      { state: 'FAILED', service: 'payment', nodes: ['payment', 'ledger'], operation: 'Record outcome', result: 'FAILED, nothing posted', explanation: 'Because the ledger confirmed it posted nothing, no compensation is needed. FAILED is only used for a confirmed refusal, and the customer sees a clear reason.', a: A0, b: B0, ok: true },
    ],
  },
  {
    id: 'unknown',
    label: 'Timeout: unknown outcome',
    blurb: 'The response is lost. The saga must not guess.',
    states: ['INITIATED', 'POSTING', 'COMPLETED'],
    steps: [
      { state: 'INITIATED', service: 'payment', nodes: ['client', 'gateway', 'user', 'payment'], operation: 'Create transaction', result: 'State = INITIATED', explanation: 'The transaction is persisted before the remote call, so a crash here is recoverable.', a: A0, b: B0 },
      { state: 'POSTING', service: 'ledger', nodes: ['payment', 'ledger'], operation: 'Post journal PAYMENT:{id}', result: 'No response (timeout)', explanation: 'The ledger actually committed, but the saga cannot know that. A timeout is an unknown outcome, not a failure, so it does not compensate and does not mark FAILED.', a: A0 - AMT, b: B0 + AMT, bad: true },
      { state: 'POSTING', service: 'ledger', nodes: ['payment', 'ledger'], operation: 'Retry, same reference, after back-off', result: 'Existing journal replayed', explanation: 'The posting is idempotent: the ledger locks the accounts, finds the reference, and returns the original journal instead of posting again. If retries run out, the payment goes to MANUAL_REVIEW, never to FAILED.', a: A0 - AMT, b: B0 + AMT, ok: true },
      { state: 'COMPLETED', service: 'payment', nodes: ['payment', 'ledger'], operation: 'Record outcome', result: 'COMPLETED', explanation: 'The saga now knows the truth. A recovery worker does the same for payments whose executor crashed, using the lease expiry.', a: A0 - AMT, b: B0 + AMT, ok: true },
    ],
  },
  {
    id: 'duplicate',
    label: 'Duplicate request',
    blurb: 'A client retries after a lost response.',
    states: ['INITIATED', 'POSTING', 'COMPLETED'],
    steps: [
      { state: 'INITIATED', service: 'payment', nodes: ['client', 'gateway', 'user', 'payment'], operation: 'Request #1 (Idempotency-Key: demo-001)', result: 'Accepted', explanation: 'The key and the request fingerprint are stored with the new transaction.', a: A0, b: B0 },
      { state: 'COMPLETED', service: 'ledger', nodes: ['payment', 'ledger'], operation: 'Post journal', result: 'COMPLETED', explanation: 'The payment completes. The response is then lost on its way back to the client.', a: A0 - AMT, b: B0 + AMT, ok: true },
      { state: 'DUPLICATE', service: 'user', nodes: ['client', 'gateway', 'user', 'payment'], operation: 'Request #2 (same key, same payload)', result: 'Same transaction returned', explanation: 'The payment service finds the key, compares fingerprints, and returns the existing transaction. No second posting happens.', a: A0 - AMT, b: B0 + AMT, ok: true },
      { state: 'DUPLICATE', service: 'payment', nodes: ['client', 'gateway', 'user', 'payment'], operation: 'Request #3 (same key, different amount)', result: 'HTTP 422', explanation: 'Reusing a key with a different payload is a client error, not a replay. It is refused so a key can never be bent into a different payment.', a: A0 - AMT, b: B0 + AMT, ok: true },
    ],
  },
  {
    id: 'reversal',
    label: 'Reversal with maker-checker',
    blurb: 'Undoing a completed payment needs two people.',
    states: ['COMPLETED', 'COMPENSATION_PENDING', 'COMPENSATING', 'REVERSED'],
    start: { a: A0 - AMT, b: B0 + AMT },
    steps: [
      { state: 'COMPLETED', service: 'payment', nodes: ['client', 'gateway', 'payment'], operation: 'OPERATOR requests a reversal', result: 'Approval PENDING', explanation: 'An operator may request a reversal but has no right to execute one. Nothing moves yet, and one request per payment can be pending at a time.', a: A0 - AMT, b: B0 + AMT },
      { state: 'COMPENSATION_PENDING', service: 'payment', nodes: ['client', 'gateway', 'payment'], operation: 'FINANCE_APPROVER approves', result: 'Approved', explanation: 'The decision is one conditional UPDATE: still pending, not expired, and checker different from maker. Two approvers cannot both win, and self-approval is impossible even if an upstream check were skipped.', a: A0 - AMT, b: B0 + AMT },
      { state: 'COMPENSATING', service: 'ledger', nodes: ['payment', 'ledger'], operation: 'Post journal REV:PAYMENT:{id}', result: 'Reversal journal posted', explanation: 'Compensation is a new, mirrored journal that reverses the original. The original journal is never touched. If the ledger refuses (for example the recipient already spent the funds), the payment goes to MANUAL_REVIEW.', a: A0 - AMT, b: B0 + AMT },
      { state: 'REVERSED', service: 'ledger', nodes: ['payment', 'ledger'], operation: 'Reversal committed', result: 'REVERSED', explanation: 'Both journals remain in the ledger and net to zero, so the full history is auditable. The approval row keeps maker, checker and outcome.', a: A0, b: B0, ok: true },
    ],
  },
]

export const simBalances = { a: A0, b: B0, amount: AMT }

/* ───────────── Saga deep dive ───────────── */
export const sagaTopics = [
  {
    id: 'why',
    title: 'Why a persistent saga',
    body: [
      'A payment crosses services that each commit on their own, so no single transaction can roll it all back.',
      'The saga persists its state, with an append-only saga_events row, in one local transaction before every remote call. A crash or restart can always resume from the stored state.',
      'A database lease (an atomic conditional UPDATE) guarantees one executor per payment across threads and instances. An expired lease makes a crashed executor’s work recoverable by the recovery worker.',
    ],
  },
  {
    id: 'journal',
    title: 'One atomic journal instead of two calls',
    body: [
      'The original design debited and credited through two separate calls, which can never be atomic. The ledger now posts one balanced journal for the whole transfer.',
      'Because of that, the generic debit-pending, debited and credit-pending steps collapse into a single POSTING state, and there is no moment in which only one leg exists.',
    ],
  },
  {
    id: 'unknown',
    title: 'A timeout is not a failure',
    body: [
      'If the ledger call times out, the outcome is unknown. The saga retries the same idempotent posting with bounded, exponential back-off.',
      'Only a confirmed refusal becomes FAILED. After bounded retries an unconfirmed step ends in MANUAL_REVIEW, where an operator resolves it. It is never silently marked failed.',
      'No remote call is made inside a long database transaction.',
    ],
  },
  {
    id: 'compensation',
    title: 'Compensation, not rollback',
    body: [
      'Compensation is the ledger’s idempotent reversal journal. The original journal is left untouched, and both stay in the history.',
      'A reversal is requested by an operator and approved by a different person, then executed by the saga, so the compensating path has the same safeguards as the original.',
    ],
  },
]

export const idempotency = {
  summary:
    'The client sends an Idempotency-Key with the payment. The payment service stores it with a SHA-256 fingerprint of the request, so repeating the same request returns the same transaction instead of repeating its financial effect.',
  flow: [
    'Same key, same payload: the existing transaction is returned (a safe replay).',
    'Same key, different payload: refused with HTTP 422.',
    'Two identical requests at once: the unique key on the transaction lets only one win, the other gets the existing transaction.',
    'Under the ledger, a unique journal reference is the final guard, so even a retry from the saga cannot post twice.',
  ],
  caveat:
    'This is idempotent handling of client retries and saga retries, verified by the e2e suite and integration tests. It is not an exactly-once delivery guarantee.',
}

/* ───────────── Ledger ───────────── */
export const ledgerRules = [
  { t: 'Balanced journals', d: 'Every journal has at least two lines, positive amounts and debits equal to credits, validated by a pure, unit-tested rules class with no framework or I/O.' },
  { t: 'Money is never floating point', d: 'BigDecimal in code, DECIMAL(19,4) in MySQL, currency-aware precision, compared with compareTo.' },
  { t: 'Immutable by the database', d: 'Triggers reject any UPDATE or DELETE on journals and entries. Corrections are new journals.' },
  { t: 'Lock first, read second', d: 'Accounts are locked in ascending id order, so concurrent postings cannot deadlock, and a duplicate sees the winner’s committed journal and replays it.' },
  { t: 'Funds checked under the lock', d: 'The balance check and the debit are in the same locked section, which closes the check-then-act race that let the first version overspend.' },
  { t: 'Unique references', d: 'A unique journal reference and a unique reverses-journal id are the final guard against double posting and double reversal.' },
]

/** Real excerpt: ledger-service/src/main/resources/db/migration/V1__double_entry_ledger.sql */
export const ledgerSql = `CREATE TABLE journals (
    id                  BIGINT       NOT NULL AUTO_INCREMENT,
    reference           VARCHAR(100) NOT NULL,
    request_fingerprint CHAR(64)     NOT NULL,
    reverses_journal_id BIGINT       NULL,
    ...
    CONSTRAINT uk_journal_reference UNIQUE (reference),
    CONSTRAINT uk_journal_reverses  UNIQUE (reverses_journal_id)
);

-- Immutability enforced by the database itself.
CREATE TRIGGER trg_journals_no_update BEFORE UPDATE ON journals
    FOR EACH ROW SIGNAL SQLSTATE '45000' SET MESSAGE_TEXT = 'journals are immutable';
CREATE TRIGGER trg_journals_no_delete BEFORE DELETE ON journals
    FOR EACH ROW SIGNAL SQLSTATE '45000' SET MESSAGE_TEXT = 'journals are immutable';`

/* ───────────── Controls: maker-checker, events, reconciliation ───────────── */
export const makerChecker = [
  { t: 'Funding', d: 'A customer can never credit themselves. An operator or finance approver requests a credit; a different finance approver approves it. The credit uses the reference DEPOSIT:FUNDING-{id}, so confirming twice cannot credit twice.' },
  { t: 'Reversals', d: 'Operators request, finance approvers approve. Approval and execution are separate steps, and a timeout leaves the request APPROVED rather than assuming an outcome.' },
  { t: 'Configuration', d: 'Limits and the payment kill switch change only through an approved change request, with a base-version check so a stale request rolls back and stays pending.' },
]

export const makerCheckerNote =
  'Enforcement lives in the database update itself: one conditional UPDATE (status pending, not expired, maker different from checker). It is owned by the service that owns the operation, so there is no distributed callback to retry.'

export const eventSteps = [
  { t: 'Same transaction', d: 'payment-service writes an outbox row in the same local transaction as the state change (COMPLETED, FAILED, REVERSED, MANUAL_REVIEW). An event exists if and only if the transition committed. There is no dual write.' },
  { t: 'Relay in order', d: 'A publisher relays rows in id order to payments.events with acks=all and an idempotent producer. A row is marked published only after the broker ack; the batch stops at the first failure to keep order.' },
  { t: 'Idempotent consumer', d: 'A crash between ack and mark gives a duplicate, never a loss, so every event has an eventId. notification-service records it in processed_events inside the same transaction as the notification, and commits the offset only afterwards.' },
  { t: 'Dead-letter topic', d: 'Malformed messages go straight to payments.events.DLT. Transient errors retry with a back-off and are then parked too, so a poison message cannot stall a partition and is never lost.' },
]

export const reconciliation = [
  { t: 'Ledger integrity', d: 'Runs in one read-only snapshot, so concurrent postings cannot raise false alarms. It checks that the ledger agrees with itself.' },
  { t: 'Payments versus ledger', d: 'payment-service compares each settled payment with the ledger by reference. FAILED_BUT_POSTED is the loudest finding: the saga believes no money moved while the ledger disagrees.' },
  { t: 'Unknown is not missing', d: 'A ledger lookup that fails is UNVERIFIED (the run is INCOMPLETE). Only a clean 404 counts as evidence of absence, the same rule as the saga’s timeout handling.' },
  { t: 'Report, never repair', d: 'Runs and findings are stored append-only. Reconciliation never edits balances; corrections are new journals approved through maker-checker.' },
]

/* ───────────── Security ───────────── */
export const securityLayers = [
  { n: 1, title: 'Gateway', body: 'One public origin. Allow-listed routes only, per-IP rate limits on sign-in and API, strict CSP, and a fail-closed /auth/session-check (~5 s cache) that immediately blocks deactivated accounts without waiting for JWT expiry.' },
  { n: 2, title: 'Identity', body: 'RS256-signed JWT access tokens (10 min) verified via JWKS, single-use rotating refresh tokens in an HttpOnly SameSite=Strict cookie with reuse detection, optional backend-verified Google Sign-In (no auto account merging), and confirmed-only email verification.' },
  { n: 3, title: 'Authorization', body: 'Permission-based roles checked on the server for every endpoint, plus ownership checks so a customer can only reach their own account. CUSTOMER, ADMIN, OPERATOR, FINANCE_APPROVER and AUDITOR are limited to their duties.' },
  { n: 4, title: 'Service boundary', body: 'Services sit on an internal Docker network. Service-to-service calls use a constant-time SHA-256 secret check (replacing per-call BCrypt), and Kafka enforces SASL/PLAIN per-service credentials with least-privilege topic ACLs.' },
  { n: 5, title: 'Data and containers', body: 'One schema and least-privilege MySQL user per service, Flyway + ddl-auto: validate across all 6 services, DB immutability triggers on ledger journals, saga_events, and reconciliation tables, and non-root hardened Java containers.' },
]

export const notClaimed = [
  'PCI DSS or any banking certification',
  'An independent security audit (the review is a self-review)',
  'A real payment network, KYC or regulatory integration',
  'Production TLS (HTTPS mode uses a self-signed certificate locally)',
  'Kubernetes or cloud deployment',
]

export const openItems = [
  'TLS is optional locally; a real deployment needs a CA-issued certificate and long HSTS lifetime.',
  'Kafka uses SASL_PLAINTEXT on the internal Docker network; production needs SASL_SSL encryption.',
  'Reconciliation endpoints are staff-only and have no per-account scope.',
  'nginx master process runs as root inside its container (workers are unprivileged).',
]

/* ───────────── Stack ───────────── */
export const stack = [
  { group: 'Backend', items: ['Java 17', 'Spring Boot 3.5', 'Spring MVC', 'Spring Data JPA', 'Spring Security', 'Flyway'] },
  { group: 'Data and messaging', items: ['MySQL 8', 'Apache Kafka (KRaft)', 'Transactional outbox'] },
  { group: 'Frontend and gateway', items: ['React 18', 'TypeScript', 'Vite', 'React Router 7', 'nginx'] },
  { group: 'Security', items: ['RS256 JWT + JWKS', 'HttpOnly refresh cookie', 'Bcrypt', 'Content-Security-Policy'] },
  { group: 'Observability', items: ['Spring Actuator on a private port', 'Micrometer', 'Prometheus', 'Grafana'] },
  { group: 'Testing', items: ['JUnit', 'Testcontainers (MySQL, Kafka)', 'Vitest', 'End-to-end suite (Node)', 'Load test with invariants'] },
  { group: 'DevOps', items: ['Docker', 'Docker Compose', 'GitHub Actions', 'Dependabot', 'Maven'] },
]

/* ───────────── Challenges ───────────── */
export interface Challenge {
  id: string
  title: string
  problem: string
  approach: string
  tradeoffs: string[]
  outcome: string
  lessons: string
}

export const challenges: Challenge[] = [
  {
    id: 'audit',
    title: 'Auditing my own first version',
    problem: 'The first prototype used Double for money, separate non-atomic debit and credit calls, a fake idempotency id built from the clock, a saga that treated every timeout as failure, and an unauthenticated deposit endpoint.',
    approach: 'I audited it, wrote down the findings by priority, tagged the baseline, and rebuilt in verified increments: ledger first, then payment idempotency, the persistent saga, compensation, then authentication and the rest.',
    tradeoffs: ['Evolving in place kept the working system alive but meant carrying legacy endpoints as adapters for a while.', 'Each increment had to be small enough to verify, which made the history longer.'],
    outcome: 'The findings and the decisions behind each fix are recorded as 30 architecture decision records and a phase-by-phase progress log.',
    lessons: 'Money correctness is mostly about removing classes of bug (floats, races, guessing on timeouts), not patching instances.',
  },
  {
    id: 'concurrency',
    title: 'Concurrent payments from one account',
    problem: 'A balance check in one service and a debit in another is a check-then-act race: parallel payments could overspend.',
    approach: 'The funds check moved into the ledger and runs under a pessimistic lock, with accounts locked in ascending id order to avoid deadlocks, and the reference lookup done after locking so a duplicate replays the winner.',
    tradeoffs: ['Payments from one hot account queue on its lock, which caps throughput for that account.', 'Reading under REPEATABLE READ meant ordering the lock before the lookup.'],
    outcome: 'The e2e suite fires twelve payments at once against an account that can afford seven, and asserts no overspend and conserved money.',
    lessons: 'Correctness under concurrency has to be tested with real parallel requests, not argued.',
  },
  {
    id: 'latency',
    title: '82% lower median payment latency',
    problem: 'The first complete load run on a developer laptop (8 customers, target 10 payments/s for 30 s) completed all 154 payments, but p50 was about 3.0 s and p99 about 10.6 s.',
    approach: 'Instead of guessing, I added latency histograms and a report that reads per-endpoint timings from Prometheus. Trivial ledger calls averaged roughly 240 ms, pointing at per-call BCrypt on the machine credential rather than at business logic.',
    tradeoffs: ['The fix uses a SHA-256 constant-time compare for a generated high-entropy secret only; human passwords stay on BCrypt.', 'These are historical developer-laptop load-test measurements, not production capacity claims. Tail latency remained: p95 about 5 s, one 30 s maximum, and two dropped connections were retried.'],
    outcome: 'The Phase 9.11 before-and-after load test, recorded in PROJECT_PROGRESS.md, showed spread payment p50 falling from 3,183 ms to 576 ms (82% lower) and p99 from 8,924 ms to 5,705 ms. Mean ledger account GET/POST latency fell from roughly 240 ms to 15–19 ms. Hot-account throughput rose from 7.05 to 28.6 payments/s (4.1×). All financial invariants passed.',
    lessons: 'Measure, find the dominant fixed cost, change that, then measure again.',
  },
  {
    id: 'upgrade',
    title: 'An upgrade that exposed a hidden defect',
    problem: 'Moving from Spring Boot 3.1 (out of support) to 3.5 made unknown paths, wrong methods and malformed JSON return HTTP 500, because catch-all handlers swallowed the new framework exceptions.',
    approach: 'Explicit 404, 405, 415 and 400 mappings in all six services, and a test that fails if a client mistake becomes a 500.',
    tradeoffs: ['A major Spring Boot 4 migration is deliberately left as a separate step, and Dependabot ignores major bumps.'],
    outcome: 'CI across all six services, the frontend and the full-stack e2e run keeps the upgrade honest.',
    lessons: 'A dependency update is also a test of your assumptions.',
  },
]

/* ───────────── API showcase ───────────── */
export interface ApiExample {
  id: string
  method: string
  path: string
  title: string
  request?: string
  response: string
  note?: string
}

/** Paths, headers and field names come from the e2e suite (e2e/securepay.e2e.test.mjs); responses are abridged. */
export const apiExamples: ApiExample[] = [
  {
    id: 'pay', method: 'POST', path: '/api/users/{customerId}/payments', title: 'Send a payment',
    note: 'Header: Idempotency-Key. Authorization: Bearer <access token>.',
    request: `{
  "toUserId": 2,
  "amount": 250
}`,
    response: `{
  "transactionId": 42,
  "status": "COMPLETED"
}`,
  },
  {
    id: 'replay', method: 'POST', path: '/api/users/{customerId}/payments', title: 'Replay with the same key',
    note: 'Same Idempotency-Key and same body: the same transaction comes back and no money moves again.',
    request: `{
  "toUserId": 2,
  "amount": 250
}`,
    response: `{
  "transactionId": 42,
  "status": "COMPLETED"
}`,
  },
  {
    id: 'fund', method: 'POST', path: '/api/users/funding-requests', title: 'Request a funding credit (operator)',
    note: 'A different finance approver then calls POST /api/users/funding-requests/{id}/approve. The maker cannot approve.',
    request: `{
  "customerId": 1,
  "amount": 1000,
  "reason": "Opening balance"
}`,
    response: `{
  "id": 7,
  "status": "PENDING"
}`,
  },
  {
    id: 'refuse', method: 'POST', path: '/api/users/{customerId}/payments', title: 'Refused payment',
    note: 'Refusals (amount above the balance, zero, negative, or over the configured limit) never move money.',
    response: `HTTP 4xx, or status "FAILED"
Balances unchanged.`,
  },
]

/* ───────────── Run it ───────────── */
export const runSteps = [
  { t: 'Prerequisite', d: 'Docker Desktop, or Docker Engine with Compose v2. Java and Node are not needed to run it.' },
  { t: 'Start', d: 'Run build-and-run.bat (Windows) or ./build-and-run.sh (Linux or macOS). The first run builds every image, generates all secrets into a git-ignored .env, waits until every service is healthy and prints the URLs.' },
  { t: 'Open', d: 'The web app is at http://localhost:3000 and Grafana at http://localhost:3001. The first administrator comes from the generated .env and must change the password at first sign-in. There are no default credentials in the repository.' },
  { t: 'Try the flows', d: 'Create an operator and a finance approver, register two customers, request and approve funding, send money, then open Activity, run both reconciliations and read the audit log.' },
]

export const scripts = [
  { n: 'build-and-run', d: 'Build, start, wait for health, print URLs' },
  { n: 'stop-all', d: 'Stop containers and keep all data' },
  { n: 'rebuild', d: 'Rebuild images and restart' },
  { n: 'reset-environment', d: 'Delete all data and volumes (asks you to type RESET)' },
]

export const roles = [
  { r: 'CUSTOMER', d: 'Own balance, payments and statement' },
  { r: 'ADMIN', d: 'Users, roles and audit; proposes configuration changes' },
  { r: 'OPERATOR', d: 'Payment investigation, reversal and funding requests, reconciliation runs' },
  { r: 'FINANCE_APPROVER', d: 'Approves funding, reversals and configuration changes made by others' },
  { r: 'AUDITOR', d: 'Read-only: audit trail, ledger views, reconciliation results' },
]

export const quality = [
  { t: 'Backend tests', d: '237 unit and integration test methods across six services. Integration tests run against real MySQL and Kafka through Testcontainers.' },
  { t: 'Frontend tests', d: 'Vitest suites for routing, session handling, the API client and each screen.' },
  { t: 'End-to-end', d: '22 tests through the public gateway: access control, fail-closed revocation, maker-checker, idempotent replay, refusals, parallel payments that must not overspend, conservation of money, reconciliation and audit.' },
  { t: 'Load test', d: 'A reusable Node tool: steady and hot-account traffic, latency percentiles, and afterwards checks that total money is unchanged, no balance is negative and both reconciliations pass.' },
  { t: 'CI', d: 'GitHub Actions builds and tests every service and the frontend, audits production npm dependencies, validates compose files, builds all images, then runs the e2e suite (and an HTTPS check) on the full stack. Dependabot opens weekly update PRs.' },
]

export const observability = [
  'Health and metrics on a private management port (8081) that the gateway never routes',
  'Container health checks call actuator health, including the database, so healthy means ready',
  'Prometheus scrapes all six services; Grafana is bound to loopback with a provisioned overview dashboard',
  'Latency histograms feed p50, p95 and p99 panels',
]

/* ───────────── Outcomes ───────────── */
export const outcomes = [
  'Six Spring Boot services, a React web app and an nginx gateway run from one command in Docker.',
  'A persistent saga with idempotent intake, leases, bounded retries, compensation and a manual-review state.',
  'A double-entry ledger with database-enforced immutability and verified conservation of money.',
  'Maker-checker for funding, reversals and configuration, enforced in the database write.',
  'Outbox-to-Kafka events with an idempotent consumer and a dead-letter topic.',
  'Two read-only reconciliations with append-only evidence.',
  'Observability, CI on every change, and a written security review with open items listed.',
]

export const roadmap = [
  'CA-issued TLS certificate and long HSTS lifetime for a production deployment',
  'Kafka SASL_SSL transport encryption',
  'Per-account scope for reconciliation endpoints',
  'Re-run the benchmark on the current release and investigate the remaining tail latency and dropped connections',
]

/* Verifiable facts about the repository (counted from its contents). */
export const glance = [
  { v: '6', l: 'Spring Boot services' },
  { v: '81', l: 'REST endpoints across 6 services' },
  { v: '8', l: 'Saga states' },
  { v: '237', l: 'Backend test methods' },
  { v: '22', l: 'End-to-end tests' },
  { v: '30', l: 'Architecture decision records' },
]

export const glanceStack = ['Java 17', 'Spring Boot 3.5', 'MySQL 8', 'Kafka (SASL/ACLs)', 'Flyway', 'React + TypeScript', 'Docker Compose', 'Prometheus + Grafana', 'GitHub Actions']

/* ───────────── REST endpoint counts (counted from the controllers) ───────────── */
export const endpointMethod =
  'Counted from the source: every @GetMapping, @PostMapping, @PutMapping, @PatchMapping and @DeleteMapping on a @RestController method across all six services. Actuator endpoints and the SPA are excluded.'

export const endpointStats = [
  { service: 'Auth', total: 24, gateway: 21, internal: 3, does: 'Sign-in, Google OAuth, refresh, logout, registration, email confirmation, password change; admin user, role and audit APIs; internal JWKS & session-check.' },
  { service: 'User', total: 18, gateway: 17, internal: 1, does: 'Customer accounts, balance and statement, payment entry, payee lookup, customer & staff funding requests with approve, reject and complete.' },
  { service: 'Payment', total: 13, gateway: 13, internal: 0, does: 'Create and read payments, immutable saga event history, reversal requests and approvals, manual-review retry, reconciliation runs.' },
  { service: 'Ledger', total: 15, gateway: 3, internal: 12, does: 'Accounts, journals, reversals and statements for other services; three reconciliation endpoints are staff-facing.' },
  { service: 'Config', total: 7, gateway: 6, internal: 1, does: 'Parameter catalogue, history, change requests with approve and reject; one internal read for consumers.' },
  { service: 'Notification', total: 4, gateway: 4, internal: 0, does: 'Customer notification inbox, mark-read actions, and staff work-bell queue.' },
]
