declare global {
  interface Window { gtag?: (...args: unknown[]) => void }
}
export function trackEvent(eventName: string, parameters: Record<string, string | number | boolean> = {}) {
  if (typeof window === 'undefined' || typeof window.gtag !== 'function') return
  window.gtag('event', eventName, parameters)
}
