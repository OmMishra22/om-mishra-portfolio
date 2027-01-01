import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

/** Scrolls to the hash target (waiting for lazy-loaded pages to mount), or to the top for a new route. */
export function ScrollManager() {
  const { pathname, hash, key } = useLocation()
  useEffect(() => {
    if (!hash) { window.scrollTo({ top: 0, behavior: pathname === '/' ? 'auto' : 'instant' }); return }
    const id = hash.slice(1)
    let tries = 0
    let timer = 0
    const tick = () => {
      const el = document.getElementById(id)
      if (el) { el.scrollIntoView(); return }
      if (tries++ < 60) timer = window.setTimeout(tick, 50)
    }
    tick()
    return () => window.clearTimeout(timer)
  }, [pathname, hash, key])
  return null
}
