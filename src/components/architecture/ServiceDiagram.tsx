import type { ServiceId } from '@/data/securepay'

// Stack the browser above the gateway so the diagram and inspector fit together.
const W = 132
const H = 54
const pos: Record<Exclude<ServiceId, 'mysql'>, { x: number; y: number; label: string; sub: string }> = {
  client: { x: 12, y: 12, label: 'Browser', sub: 'React SPA' },
  gateway: { x: 12, y: 100, label: 'Gateway', sub: 'nginx · :3000' },
  auth: { x: 176, y: 20, label: 'Auth', sub: 'JWT · roles' },
  user: { x: 176, y: 100, label: 'User', sub: 'accounts' },
  payment: { x: 176, y: 180, label: 'Payment', sub: 'saga' },
  config: { x: 340, y: 100, label: 'Config', sub: 'limits' },
  ledger: { x: 340, y: 180, label: 'Ledger', sub: 'double-entry' },
  kafka: { x: 176, y: 260, label: 'Kafka', sub: 'events' },
  notification: { x: 340, y: 260, label: 'Notification', sub: 'consumer' },
}

const edges: { a: ServiceId; b: ServiceId; d: string; dashed?: boolean }[] = [
  { a: 'client', b: 'gateway', d: 'M78 66V100' },
  { a: 'gateway', b: 'auth', d: 'M144 127H160V47H176' },
  { a: 'gateway', b: 'user', d: 'M144 127H176' },
  { a: 'gateway', b: 'payment', d: 'M144 127H160V207H176' },
  { a: 'user', b: 'payment', d: 'M242 154V180' },
  { a: 'payment', b: 'ledger', d: 'M308 207H340' },
  { a: 'payment', b: 'config', d: 'M308 195H324V127H340', dashed: true },
  { a: 'payment', b: 'kafka', d: 'M242 234V260' },
  { a: 'kafka', b: 'notification', d: 'M308 287H340' },
]

interface Props {
  active?: ServiceId[]
  bad?: ServiceId[]
  picked?: ServiceId
  onPick?: (id: ServiceId) => void
  label?: string
}

export function ServiceDiagram({ active = [], bad = [], picked, onPick, label = 'SecurePay Core architecture' }: Props) {
  const mysqlActive = active.includes('mysql')
  const key = (id: ServiceId) => (e: React.KeyboardEvent) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onPick?.(id) } }
  return (
    <svg className="svc-svg" viewBox="0 0 484 376" role="group" aria-label={label}>
      <path className="net-boundary" d="M168 3H469Q481 3 481 15V361Q481 373 469 373H15Q3 373 3 361V96Q3 84 15 84H144Q156 84 156 72V15Q156 3 168 3Z" />
      <text className="net-label" x="342" y="50">DOCKER NETWORK</text>
      {edges.map((e) => {
        const on = picked ? picked === e.a || picked === e.b : active.includes(e.a) && active.includes(e.b)
        const isBad = on && (bad.includes(e.a) || bad.includes(e.b))
        return <path key={e.a + e.b} d={e.d} className={`svc-edge ${on ? 'is-active' : ''} ${isBad ? 'is-bad' : ''}`} strokeDasharray={e.dashed && !on ? '4 4' : undefined} />
      })}
      {(Object.keys(pos) as (keyof typeof pos)[]).map((id) => {
        const p = pos[id]
        const cls = ['svc-node', active.includes(id) && 'is-active', bad.includes(id) && 'is-bad', onPick && 'is-clickable', picked === id && 'is-picked'].filter(Boolean).join(' ')
        const handlers = onPick ? { role: 'button' as const, tabIndex: 0, 'aria-pressed': picked === id, 'aria-label': `${p.label}: ${p.sub}`, onClick: () => onPick(id), onKeyDown: key(id) } : {}
        return (
          <g key={id} className={cls} {...handlers}>
            <rect x={p.x} y={p.y} width={W} height={H} rx="9" />
            <text x={p.x + 9} y={p.y + 23}>{p.label}</text>
            <text className="s" x={p.x + 9} y={p.y + 41}>{p.sub}</text>
          </g>
        )
      })}
      <g
        className={['svc-node', mysqlActive && 'is-active', onPick && 'is-clickable', picked === 'mysql' && 'is-picked'].filter(Boolean).join(' ')}
        {...(onPick ? { role: 'button' as const, tabIndex: 0, 'aria-pressed': picked === 'mysql', 'aria-label': 'MySQL: one schema and user per service', onClick: () => onPick('mysql'), onKeyDown: key('mysql') } : {})}
      >
        <rect x="12" y="326" width="460" height="38" rx="9" />
        <text x="242" y="351" textAnchor="middle">MySQL · one schema and user per service</text>
      </g>
    </svg>
  )
}
