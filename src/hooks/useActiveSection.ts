import { useEffect, useState } from 'react'

export function useActiveSection(ids: string[], enabled = true): string {
  const [active, setActive] = useState(ids[0] ?? '')
  const key = ids.join('|')
  useEffect(() => {
    if (!enabled) return
    const sections = key.split('|').map(id => document.getElementById(id))
      .filter((el): el is HTMLElement => !!el)
    if (!sections.length) return
    let frame = 0
    function update() {
      frame = 0
      const bottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2
      const line = Math.max(105, Math.min(window.innerHeight * .3, 200))
      let current = sections[0]
      for (const section of sections) {
        if (!bottom && section.getBoundingClientRect().top > line) break
        current = section
      }
      setActive(current.id)
    }
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update) }
    const resize = new ResizeObserver(schedule)
    sections.forEach(section => resize.observe(section))
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    update()
    return () => {
      resize.disconnect()
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
    }
  }, [key, enabled])
  return active
}
