import { useId } from 'react'
import { ArrowLeftRight, Bell, BookOpen, Database, Globe, Radio, Server, Settings2, ShieldCheck, UserRound } from 'lucide-react'
import type { ServiceId } from '@/data/securepay'
import { cx } from '@/lib/cx'

const nodes = [
  ['client', 95, 54, 'Browser', Globe],
  ['gateway', 285, 54, 'Gateway', Server],
  ['auth', 475, 54, 'Auth', ShieldCheck],
  ['user', 95, 179, 'User', UserRound],
  ['payment', 285, 179, 'Payment', ArrowLeftRight],
  ['config', 475, 179, 'Config', Settings2],
  ['ledger', 95, 304, 'Ledger', BookOpen],
  ['kafka', 285, 304, 'Kafka', Radio],
  ['notification', 475, 304, 'Notification', Bell],
  ['mysql', 285, 397, 'MySQL', Database],
] as const

// Keep the same positions in the overview, simulator and explorer. Secondary
// connections only appear on selection to keep the main payment path legible.
const routes: [ServiceId, ServiceId, string, boolean?][] = [
  ['client', 'gateway', 'M95 64H285'],
  ['gateway', 'auth', 'M285 64H475'],
  ['gateway', 'user', 'M285 64V119H95V189'],
  ['gateway', 'payment', 'M285 64V189'],
  ['user', 'payment', 'M95 189H285'],
  ['payment', 'config', 'M285 189H475'],
  ['payment', 'ledger', 'M285 189V246H95V314'],
  ['payment', 'kafka', 'M285 189V314'],
  ['kafka', 'notification', 'M285 314H475'],
  ['gateway', 'config', 'M285 64V119H475V189', true],
  ['gateway', 'notification', 'M285 64V119H555V314H475', true],
  ['auth', 'user', 'M475 64V119H95V189', true],
  ['user', 'ledger', 'M95 189V314', true],
]

interface Props {
  active?: ServiceId[]
  bad?: ServiceId[]
  picked?: ServiceId
  onPick?: (id: ServiceId) => void
  label: string
  preview?: boolean
}

const lid = 'M-55 -33H55Q61 -33 65 -26L78 14Q82 27 69 27H-69Q-82 27 -78 14L-65 -26Q-61 -33 -55 -33Z'
const edge = 'M-79 18V30Q-79 39 -69 39H69Q79 39 79 30V18Z'

export function ServiceDiagram({ active = [], bad = [], picked, onPick, label, preview }: Props) {
  const uid = useId().replace(/:/g, '')
  const paint = (id: string) => 'url(#' + uid + id + ')'
  return (
    <svg className={cx('platform', preview && 'platform--preview')} viewBox="0 0 570 428"
      role={onPick ? 'group' : 'img'} aria-label={label}>
      <defs>
        <linearGradient id={uid+'glass'} x2="0" y2="1">
          <stop stopColor="#234568"/><stop offset="1" stopColor="#0b192e"/>
        </linearGradient>
        <linearGradient id={uid+'sides'}>
          <stop stopColor="#355675"/><stop offset=".07" stopColor="#111f36"/>
          <stop offset=".88" stopColor="#07172a"/><stop offset="1" stopColor="#305175"/>
        </linearGradient>
        <pattern id={uid+'grid'} width="68" height="34" patternUnits="userSpaceOnUse">
          <path d="M0 0L68 34M68 0L0 34" stroke="#538cd4" strokeWidth=".7" opacity=".32" />
          <circle cx="34" cy="17" r="1.3" fill="#91d5ff" opacity=".6"/>
        </pattern>
        <radialGradient id={uid+'fade'}><stop offset=".42" stopColor="white"/><stop offset="1"/></radialGradient>
        <mask id={uid+'mask'}><ellipse cx="285" cy="203" rx="400" ry="260" fill={paint('fade')}/></mask>
      </defs>
      <rect x="-115" y="-57" width="800" height="520" fill={paint('grid')} mask={paint('mask')} pointerEvents="none"/>
      {routes.map(([a, b, d, secondary], i) => {
        const lit = picked ? a === picked || b === picked : active.includes(a) && active.includes(b)
        if (secondary && !lit) return null
        return (
          <g key={a+b} className={cx('route', lit && 'lit', lit && (bad.includes(a) || bad.includes(b)) && 'failed')}>
            <path d={d} />
            {(preview || lit) && <path className="packet" d={d} pathLength="100" style={{ animationDelay: -(i % 5) * .48+'s' }}/>}
          </g>
        )
      })}
      {nodes.map(([id, x, y, name, Icon]) => {
        const lit = active.includes(id) || picked === id || (preview && id === 'payment')
        const db = id === 'mysql'
        const handlers = onPick ? {
          role: 'button' as const, tabIndex: 0, 'aria-label': name, 'aria-pressed': picked === id,
          onClick: () => onPick(id),
          onKeyDown: (event: React.KeyboardEvent) => {
            if (event.key === 'Enter' || event.key === ' ') {
              event.preventDefault()
              onPick(id)
            }
          },
        } : {}
        return (
          <g key={id} transform={`translate(${x} ${y})`}
            className={cx('station', 'station--'+id, lit && 'lit', bad.includes(id) && 'failed')} {...handlers}>
            <g className="module">
              {db ? <>
                <rect className="rim" x="-260" y="-23" width="520" height="46" rx="14" fill={paint('glass')}/>
                <Icon x="-191" y="-13" width="26" height="26"/>
                <text x="22" y="7">MySQL · one schema per service</text>
              </> : <>
                <path d={lid} transform="translate(0 17)" fill="#020817" opacity=".9"/>
                <path d={edge} fill={paint('sides')} className="rim"/>
                <path d="M-77 28Q-77 34 -67 34H67Q77 34 77 28" fill="none" stroke="currentColor" opacity=".7"/>
                <path d={lid} fill={paint('glass')} className="rim"/>
                <path d={lid} className="tint" fill="currentColor"/>
                <path d="M-59 -28H59M-69 20H-53M53 20H69" stroke="currentColor" opacity=".48"/>
                <circle cy="-28" r="20" fill="#0a2135" stroke="currentColor" strokeWidth="1.2"/>
                <Icon x="-13" y="-41" width="26" height="26" strokeWidth={1.9}/>
                <text y="15">{name}</text>
              </>}
            </g>
          </g>
        )
      })}
    </svg>
  )
}
