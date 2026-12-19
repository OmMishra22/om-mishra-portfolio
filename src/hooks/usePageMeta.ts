import { useEffect } from 'react'
import { profile } from '@/data/profile'

export function usePageMeta(title: string, description: string, path = '/') {
  useEffect(() => {
    document.title = title
    const url = `${profile.siteUrl}${path}`
    const set = (sel: string, attr: string, value: string) => {
      document.querySelector(sel)?.setAttribute(attr, value)
    }
    set('meta[name="description"]', 'content', description)
    set('meta[property="og:title"]', 'content', title)
    set('meta[property="og:description"]', 'content', description)
    set('meta[property="og:url"]', 'content', url)
    set('meta[name="twitter:title"]', 'content', title)
    set('meta[name="twitter:description"]', 'content', description)
    set('link[rel="canonical"]', 'href', url)
  }, [title, description, path])
}
