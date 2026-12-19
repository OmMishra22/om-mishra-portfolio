import type { ServiceId } from '@/data/securepay'
import { DiagramScroll } from '@/components/ui/DiagramScroll'

const W = 128
const H = 54
const pos: Record<Exclude<ServiceId, 'mysql'>, { x: number; y: number; label: string; sub: string }> = {
  client: { x: 8, y: 106, label: 'Browser', sub: 'React SPA' },
  gateway: { x: 160, y: 106, label: 'Gateway', sub: 'nginx · :3000' },
  auth: { x: 330, y: 20, label: 'Auth', sub: 'JWT · roles · audit' },
  user: { x: 330, y: 96, label: 'User', sub: 'accounts' },
  payment: { x: 330, y: 192, label: 'Payment', sub: 'saga' },
  config: { x: 520, y: 96, label: 'Config', sub: 'limits' },
  ledger: { x: 520, y: 192, label: 'Ledger', sub: 'double-entry' },
  kafka: { x: 520, y: 284, label: 'Kafka', sub: 'payments.events' },
  notification: { x: 680, y: 284, label: 'Notification', sub: 'consumer' },
}

const edges: { id: string; a: ServiceId; b: ServiceId; d: string; dashed?: boolean }[] = [
  { id: 'c-g', a: 'client', b: 'gateway', d: 'M136 133 H160' },
  { id: 'g-a', a: 'gateway', b: 'auth', d: 'M288 133 H310 V47 H330' },
  { id: 'g-u', a: 'gateway', b: 'user', d: 'M310 123 H330' },
  { id: 'g-p', a: 'gateway', b: 'payment', d: 'M310 133 V219 H330' },
  { id: 'u-p', a: 'user', b: 'payment', d: 'M394 150 V192' },
  { id: 'p-l', a: 'payment', b: 'ledger', d: 'M458 219 H520' },
  { id: 'p-c', a: 'payment', b: 'config', d: 'M458 205 H488 V123 H520', dashed: true },
  { id: 'p-k', a: 'payment', b: 'kafka', d: 'M420 246 V311 H520' },
  { id: 'k-n', a: 'kafka', b: 'notification', d: 'M648 311 H680' },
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
    <DiagramScroll minWidth={700} label="Architecture diagram">
    <svg className="svc-svg" viewBox="0 0 820 410" role="group" aria-label={label}>
      <rect className="net-boundary" x="146" y="6" width="668" height="398" rx="14" />
      <text className="net-label" x="162" y="24">DOCKER NETWORK</text>
      {edges.map((e) => {
        const on = active.includes(e.a) && active.includes(e.b)
        const isBad = on && (bad.includes(e.a) || bad.includes(e.b))
        return <path key={e.id} d={e.d} className={`svc-edge ${on ? 'is-active' : ''} ${isBad ? 'is-bad' : ''}`} strokeDasharray={e.dashed && !on ? '4 4' : undefined} />
      })}
      {(Object.keys(pos) as (keyof typeof pos)[]).map((id) => {
        const p = pos[id]
        const cls = ['svc-node', active.includes(id) && 'is-active', bad.includes(id) && 'is-bad', onPick && 'is-clickable', picked === id && 'is-picked'].filter(Boolean).join(' ')
        const handlers = onPick ? { role: 'button' as const, tabIndex: 0, 'aria-pressed': picked === id, 'aria-label': `${p.label}: ${p.sub}`, onClick: () => onPick(id), onKeyDown: key(id) } : {}
        return (
          <g key={id} className={cls} {...handlers}>
            <rect x={p.x} y={p.y} width={W} height={H} rx="9" />
            <text x={p.x + 12} y={p.y + 23}>{p.label}</text>
            <text className="s" x={p.x + 12} y={p.y + 41}>{p.sub}</text>
          </g>
        )
      })}
      <g
        className={['svc-node', mysqlActive && 'is-active', onPick && 'is-clickable', picked === 'mysql' && 'is-picked'].filter(Boolean).join(' ')}
        {...(onPick ? { role: 'button' as const, tabIndex: 0, 'aria-pressed': picked === 'mysql', 'aria-label': 'MySQL: one schema and user per service', onClick: () => onPick('mysql'), onKeyDown: key('mysql') } : {})}
      >
        <rect x="330" y="356" width="478" height="36" rx="9" />
        <text x="344" y="379">MySQL · one schema and one least-privilege user per service</text>
      </g>
    </svg>
    </DiagramScroll>
  )
}
