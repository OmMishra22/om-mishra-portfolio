import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight, Pause, Play } from 'lucide-react'
import { motion, useInView, useMotionValue, useReducedMotion, useSpring } from 'framer-motion'
import { ServiceDiagram } from '@/components/architecture/ServiceDiagram'
import { trackEvent } from '@/lib/analytics'

export function HeroVisual() {
  const ref = useRef<HTMLDivElement>(null)
  const visible = useInView(ref)
  const reduce = useReducedMotion()
  const [paused, setPaused] = useState(false)
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const rotateX = useSpring(y, { stiffness: 90, damping: 17 })
  const rotateY = useSpring(x, { stiffness: 90, damping: 17 })
  const still = reduce || paused || !visible

  return (
    <div ref={ref} className={'map-preview'+(still ? ' still' : '')}
      onPointerMove={e => {
        if (still || e.pointerType !== 'mouse') return
        const r = e.currentTarget.getBoundingClientRect()
        x.set(((e.clientX-r.left)/r.width-.5)*18)
        y.set(((e.clientY-r.top)/r.height-.5)*-12)
      }}
      onPointerLeave={() => { x.set(0); y.set(0) }}>
      <Link to="/projects/securepay-core#architecture" aria-label="Explore the SecurePay Core platform map"
        onClick={() => trackEvent('securepay_case_study_open', { location: 'hero_map' })}>
        <span className="map-caption">SecurePay Core · Platform map</span>
        <motion.div className="map-tilt" style={still ? {rotateX:0,rotateY:0} : {rotateX,rotateY}}>
          <ServiceDiagram preview label="SecurePay Core, six services behind one public gateway"/>
        </motion.div>
        <span className="map-link">Explore architecture <ArrowUpRight size={16} /></span>
      </Link>
      {!reduce && <button type="button" aria-label={paused ? 'Play animation' : 'Pause animation'}
        onClick={() => setPaused(!paused)}>{paused ? <Play size={14}/> : <Pause size={14}/>}</button>}
    </div>
  )
}
