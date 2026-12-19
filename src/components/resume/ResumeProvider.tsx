import { createContext, lazy, Suspense, useCallback, useContext, useMemo, useRef, useState, type ReactNode } from 'react'
import { profile } from '@/data/profile'
import { trackEvent } from '@/lib/analytics'

const ResumeViewer = lazy(() => import('./ResumeViewer'))

const Ctx = createContext<{ open: () => void }>({ open: () => {} })
export const useResume = () => useContext(Ctx)

export function ResumeProvider({ children }: { children: ReactNode }) {
  const [isOpen, setOpen] = useState(false)
  const opener = useRef<HTMLElement | null>(null)

  const open = useCallback(() => {
    trackEvent('resume_preview', { location: 'resume_viewer' })
    opener.current = document.activeElement instanceof HTMLElement ? document.activeElement : null
    setOpen(true)
  }, [])
  const close = useCallback(() => {
    setOpen(false)
    window.setTimeout(() => opener.current?.focus(), 0)
  }, [])
  const value = useMemo(() => ({ open }), [open])

  return (
    <Ctx.Provider value={value}>
      {children}
      {isOpen && (
        <Suspense fallback={null}>
          <ResumeViewer src={profile.resumeHref} fileName="Om-Mishra-Resume.pdf" onClose={close} />
        </Suspense>
      )}
    </Ctx.Provider>
  )
}
