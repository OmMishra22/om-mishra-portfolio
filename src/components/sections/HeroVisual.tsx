import { useRef, useState } from 'react'
import { Pause, Play } from 'lucide-react'
import { motion, useInView, useMotionValue, useReducedMotion, useSpring } from 'framer-motion'

// A rounded square projected onto the board's two 2:1 axes.
const face = 'M-164 -11 L-22 -82 Q0 -93 22 -82 L164 -11 Q186 0 164 11 L22 82 Q0 93 -22 82 L-164 11 Q-186 0 -164 -11Z'
const side = 'M-175 0 Q-175 5.5 -164 11 L-22 82 Q0 93 22 82 L164 11 Q175 5.5 175 0 V22 Q175 27.5 164 33 L22 104 Q0 115 -22 104 L-164 33 Q-175 27.5 -175 22Z'
const traces = [
  'M0 0h75l40 -40h98l62 62h126',
  'M0 12h82l40 -40h64l88 88h140',
  'M0 24h90l24 -24h42l94 94h135',
  'M0 36h110l58 58h38l56 56h140',
  'M0 -14h68l42 -42h130l60 -60h110',
  'M0 -28h57l50 -50h53l82 -82h98',
  'M0 -42h47l106 -106h36l56 -56h148',
]

function Plate({ level }: { level: number }) {
  const top = level === 0
  const tint = ['#62fff0', '#25cbff', '#488aff'][level]
  return (
    <g transform={'translate(300 '+(148 + level * 86)+')'} color={tint}>
      <g className={'wafer wafer-'+level}>
        <ellipse cy="55" rx="164" ry="82" fill="url(#pool)" opacity=".55" />
        <path d={side} fill="url(#edge)" stroke="currentColor" strokeWidth=".8"/>
        {[5, 17, 21].map(y => <path key={y} d={face} transform={'translate(0 '+y+')'} fill="none" stroke="currentColor" opacity={y===17 ? .7 : .25} />)}
        {[-1,1].map(d => <g key={d} transform={'matrix('+d+' -.5 0 1 0 99)'}>
          {[42,54,66].map(x => <rect key={x} x={x} y="-3" width="7" height="3" rx="1.5" fill="#dbffff" />)}
          {Array.from({length:14},(_,i) => <path key={i} d={'M'+(90+i*4)+' -5v9'} stroke="#011332" strokeWidth="2"/>)}
        </g>)}
        <path d={face} fill={top ? 'url(#lid)' : 'url(#board)'} stroke="currentColor" strokeWidth="2"/>
        <path d={face} fill="none" stroke="currentColor" strokeWidth="4" filter="url(#blur)" />
        <path d={face} fill="url(#sheen)" stroke="url(#shine)" strokeWidth="1.3"/>
        <path d={face} transform="scale(.91)" fill="none" stroke="currentColor" opacity=".56" />
        <g transform="matrix(1 .5 -1 .5 0 0)">
          <rect x="-74" y="-74" width="148" height="148" rx="10" fill="url(#squares)" />
          {[0,90,180,270].map(a => <g transform={'rotate('+a+')'} key={a} stroke="currentColor" fill="none">
            <path d="M-57 -68h-4q-7 0 -7 7v12m6 -5v-8h11M-12 -72h24" opacity=".8"/>
            {Array.from({length:11},(_,i) => <path key={i} d={'M'+(i*8-40)+' -78v4'} strokeWidth="1.4"/>)}
            {!top && <path d="M-40 -67v14l14 14v13M-32 -67v12l10 10v12M0 -67v42M30 -67v8l-11 11v20M38 -67v11l-11 11v20" opacity=".7"/>}
          </g>)}
        </g>
        {top ? <g strokeLinecap="round" strokeLinejoin="round" strokeWidth="9" fill="none">
          {['#003a60','cyan','#edffff'].map((stroke,i) => <path key={i} d="M-32 -13l-30 14 30 14M32 -13l30 14 -30 14M15 -29l-30 60"
            transform={'translate(0 '+(i===0?5:0)+')'} filter={i===1?'url(#blur)':undefined} stroke={stroke}/>)}
        </g> : <ellipse rx="130" ry="68" fill="url(#pool)"/>}
      </g>
    </g>
  )
}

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
    <div ref={ref} className={'hardware'+(still ? ' still' : '')}
      onPointerMove={e => {
        if (still || e.pointerType !== 'mouse') return
        const r = e.currentTarget.getBoundingClientRect()
        x.set(((e.clientX-r.left)/r.width-.5)*18)
        y.set(((e.clientY-r.top)/r.height-.5)*-12)
      }}
      onPointerLeave={() => { x.set(0); y.set(0) }}>
      <motion.div style={still ? {rotateX:0,rotateY:0} : {rotateX,rotateY}}>
        <svg viewBox="0 0 600 500" aria-hidden="true">
          <defs>
            <filter id="blur" x="-100%" y="-100%" width="300%" height="300%"><feGaussianBlur stdDeviation="5"/></filter>
            <radialGradient id="pool">
              <stop stopColor="#27fff5" stopOpacity=".8"/><stop offset=".58" stopColor="#009afc" stopOpacity=".42"/><stop offset="1" stopColor="#0068fe" stopOpacity="0"/>
            </radialGradient>
            <linearGradient id="edge">
              <stop stopColor="#056c96"/><stop offset=".04" stopColor="#032943"/><stop offset=".46" stopColor="#093855"/>
              <stop offset=".5" stopColor="#358ca7"/><stop offset=".56" stopColor="#042140"/><stop offset=".96" stopColor="#081936"/><stop offset="1" stopColor="#027193"/>
            </linearGradient>
            <linearGradient id="lid" x2=".8" y2="1">
              <stop stopColor="#127889"/><stop offset=".5" stopColor="#054563"/><stop offset="1" stopColor="#062041"/>
            </linearGradient>
            <linearGradient id="board" x2=".3" y2="1">
              <stop stopColor="#071129"/><stop offset=".75" stopColor="#075779"/><stop offset="1" stopColor="#031232"/>
            </linearGradient>
            <linearGradient id="sheen" x2=".95" y2=".3">
              <stop stopColor="#7effee" stopOpacity=".3"/><stop offset=".44" stopColor="#42f5ef" stopOpacity=".04"/>
              <stop offset=".45" stopColor="#43f2ff" stopOpacity=".1"/><stop offset=".85" stopColor="#288dff" stopOpacity=".02"/>
            </linearGradient>
            <linearGradient id="shine"><stop stopColor="white"/><stop offset=".38" stopColor="white" stopOpacity="0"/><stop offset=".55" stopColor="#e0ffff"/><stop offset="1" stopColor="white" stopOpacity=".1"/></linearGradient>
            <pattern id="squares" width="12" height="12" patternUnits="userSpaceOnUse">
              <path d="M0 12V0H12" fill="none" stroke="#92fffa" strokeWidth=".65" opacity=".3"/>
            </pattern>
            <pattern id="nodes" width="72" height="36" patternUnits="userSpaceOnUse">
              <path d="M0 0L72 36M72 0L0 36" stroke="#598cc4" opacity=".18" strokeWidth=".65"/>
              <circle cx="36" cy="18" r="1.2" fill="#70e9ff" opacity=".38"/>
            </pattern>
            <radialGradient id="fade"><stop offset=".35" stopColor="white"/><stop offset="1"/></radialGradient>
            <mask id="boardMask"><ellipse cx="300" cy="268" rx="392" ry="253" fill="url(#fade)"/></mask>
          </defs>
          <g mask="url(#boardMask)">
            <rect x="-100" width="800" height="530" fill="url(#nodes)"/>
            {[-1,1].flatMap(dx=>[-1,1].map(dy=>
              <g key={dx+':'+dy} transform={'matrix('+dx+' '+(.5*dy)+' '+(-dx)+' '+(.5*dy)+' 300 286)'} fill="none">
                {traces.map((d,i)=><g key={d}>
                  <path d={d} stroke={dy===1?'#2487c6':'#308b9c'} strokeWidth=".9" opacity=".7"/>
                  <path className="pulse-line" d={d} stroke={i%2?'#50eeff':'#509aff'} pathLength="100" strokeWidth="2" style={{animationDelay:-(i*.71+dx+dy)+'s'}}/>
                </g>)}
              </g>
            ))}
          </g>
          {[-1,1].map(d=><g key={d} transform={'translate(300 0) scale('+d+' 1)'}>
            {[[198,195],[120,94],[225,339],[80,410],[238,250],[155,370],[47,70]].map(([x,y],i)=>
              <g key={i} transform={'translate('+x+' '+y+')'} opacity={i%2?.6:1}>
                <circle r="6" fill="#00cffe" filter="url(#blur)"/><circle r="2" fill="#9affff"/>
                <path d="M0 0v-40" stroke="#4bdfff" strokeDasharray="1 4" opacity=".6"/>
              </g>
            )}
          </g>)}
          {[2,1,0].map(level=><Plate key={level} level={level}/>)}
        </svg>
      </motion.div>
      {!reduce && <button type="button" aria-label={paused ? 'Play animation' : 'Pause animation'}
        onClick={() => setPaused(!paused)}>{paused ? <Play size={14}/> : <Pause size={14}/>}</button>}
    </div>
  )
}
