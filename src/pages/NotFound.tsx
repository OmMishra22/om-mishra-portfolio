import { Link } from 'react-router-dom'
import { usePageMeta } from '@/hooks/usePageMeta'

export default function NotFound() {
  usePageMeta('Page not found | Om Mishra', 'The page you are looking for does not exist.')
  return (
    <div className="container not-found">
      <h1 style={{ fontSize: 40, marginBottom: 12 }}>Page not found</h1>
      <p className="muted">That page doesn’t exist.</p>
      <Link className="btn btn--primary" to="/">Back to home</Link>
    </div>
  )
}
