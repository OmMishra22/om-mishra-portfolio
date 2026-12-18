import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import { useId, useState, type ReactNode } from 'react'

interface Props {
  num?: string
  title: string
  badge?: ReactNode
  children: ReactNode
  defaultOpen?: boolean
}

export function Accordion({ num, title, badge, children, defaultOpen = false }: Props) {
  const [open, setOpen] = useState(defaultOpen)
  const id = useId()
  const reduce = useReducedMotion()
  return (
    <div className="acc">
      <h3 style={{ margin: 0, fontSize: 'inherit' }}>
        <button className="acc__btn" aria-expanded={open} aria-controls={id} onClick={() => setOpen((o) => !o)}>
          <span className="acc__title">
            {num && <span className="acc__num">{num}</span>}
            {title}
            {badge}
          </span>
          <ChevronDown className="acc__chev" size={20} aria-hidden />
        </button>
      </h3>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={id}
            role="region"
            initial={reduce ? false : { height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={reduce ? { opacity: 0 } : { height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            style={{ overflow: 'hidden' }}
          >
            <div className="acc__body">{children}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
