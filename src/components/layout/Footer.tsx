import { ArrowUp } from 'lucide-react'
import { Link, useLocation } from 'react-router-dom'
import { profile } from '@/data/profile'

export function Footer() {
  const { pathname } = useLocation()
  return (
    <footer className="container footer">
      <span>© {new Date().getFullYear()} {profile.name}</span>
      <Link to={pathname}>Back to top <ArrowUp size={16} /></Link>
    </footer>
  )
}
