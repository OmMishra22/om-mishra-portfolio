import { useReducedMotion } from 'framer-motion'
import { DiagramScroll } from '@/components/ui/DiagramScroll'

/** Compact animated view of the SecurePay Core topology (matches the repository's docker-compose). */
export function MiniArchitecture() {
  const reduce = useReducedMotion()
  const node = (x: number, y: number, label: string, sub: string, w = 92) => (
    <g key={label}>
      <rect x={x} y={y} width={w} height="40" rx="8" fill="#0e1626" stroke="#22304a" />
      <text x={x + 9} y={y + 17} fill="#f5f7fa" fontSize="12.5" fontFamily="IBM Plex Sans, sans-serif" fontWeight="500">{label}</text>
      <text x={x + 9} y={y + 31} fill="#6b7b92" fontSize="9.5" fontFamily="IBM Plex Mono, monospace">{sub}</text>
    </g>
  )
  const packet = (path: string, begin: string, color: string) => (
    <circle r="3.2" fill={color} opacity="0">
      <animateMotion dur="4.6s" begin={begin} repeatCount="indefinite" path={path} calcMode="linear" />
      <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;.08;.92;1" dur="4.6s" begin={begin} repeatCount="indefinite" />
    </circle>
  )
  return (
    <DiagramScroll minWidth={470} label="SecurePay platform map">
    <svg className="mini-arch" viewBox="0 0 534 330" role="img" aria-label="SecurePay Core topology: a browser calls the public nginx gateway, which routes to the auth, user and payment services. The payment service posts to the ledger, reads limits from the config service and publishes events through Kafka to the notification service. All services sit in a Docker network on one MySQL server.">
      <rect x="100" y="8" width="412" height="316" rx="14" fill="rgba(79,140,255,.03)" stroke="#4f8cff" strokeDasharray="6 5" strokeOpacity=".7" />
      <text x="114" y="26" fill="#4f8cff" fontSize="10.5" fontFamily="IBM Plex Mono, monospace" letterSpacing="1.2">DOCKER NETWORK</text>
      <g stroke="#3a4c70" strokeWidth="1.3" fill="none">
        <path d="M92 112 H112" /><path d="M204 112 H218" /><path d="M218 42 V182" />
        <path d="M218 42 H232" /><path d="M218 112 H232" /><path d="M218 182 H232" />
        <path d="M278 132 V162" /><path d="M324 182 H372" />
        <path d="M278 202 V232" /><path d="M324 252 H372" />
      </g>
      <path d="M324 172 H348 V112 H372" stroke="#3a4c70" strokeWidth="1.3" strokeDasharray="4 4" fill="none" />
      {node(8, 92, 'Browser', 'React SPA', 84)}
      {node(112, 92, 'Gateway', 'nginx :3000')}
      {node(232, 22, 'Auth', 'JWT · roles')}
      {node(232, 92, 'User', 'accounts')}
      {node(232, 162, 'Payment', 'saga')}
      {node(372, 92, 'Config', 'limits')}
      {node(372, 162, 'Ledger', 'journals')}
      {node(232, 232, 'Kafka', 'outbox events')}
      {node(372, 232, 'Notification', 'consumer')}
      <rect x="232" y="288" width="232" height="26" rx="8" fill="#0e1626" stroke="#22304a" />
      <text x="244" y="305" fill="#9ba9bb" fontSize="10.5" fontFamily="IBM Plex Mono, monospace">MySQL · schema + user per service</text>
      {!reduce && (
        <>
          {packet('M50 112 H218 V182 H418', '0s', '#25c6da')}
          {packet('M278 182 V252 H418', '2.3s', '#e3a64a')}
        </>
      )}
    </svg>
    </DiagramScroll>
  )
}
