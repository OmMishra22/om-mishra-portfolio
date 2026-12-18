import { Info } from 'lucide-react'
import type { ReactNode } from 'react'

export function Notice({ children }: { children: ReactNode }) {
  return (
    <div className="notice" role="note">
      <Info size={16} aria-hidden />
      <div>{children}</div>
    </div>
  )
}
