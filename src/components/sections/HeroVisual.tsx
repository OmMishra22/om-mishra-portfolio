import { Link } from 'react-router-dom'
import { MiniArchitecture } from '@/components/architecture/MiniArchitecture'

/** Hero visual: the real SecurePay Core topology, linking to the architecture section of the case study. */
export function HeroVisual() {
  return (
    <figure className="hv">
      <Link className="hv__card" to="/projects/securepay-core#architecture" aria-label="SecurePay Core platform map: open the architecture in the case study">
        <div className="hv__cap"><span>SecurePay Core · platform map</span><span className="tag">6 services · 1 public gateway</span></div>
        <MiniArchitecture />
        <div className="hv__foot"><span>Persistent saga · double-entry ledger · outbox to Kafka</span><span className="hv__go">Open architecture →</span></div>
      </Link>
    </figure>
  )
}
