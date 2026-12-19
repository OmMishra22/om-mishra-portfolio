import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

export function PageViewTracker() {
  const location = useLocation()
  useEffect(() => {
    if (typeof window.gtag !== 'function') return
    window.gtag('event', 'page_view', {
      page_path: `${location.pathname}${location.search}${location.hash}`,
      page_location: window.location.href,
      page_title: document.title,
    })
  }, [location.pathname, location.search, location.hash])
  return null
}
