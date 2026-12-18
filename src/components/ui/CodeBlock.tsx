import { Check, Copy } from 'lucide-react'
import { useCopy } from '@/hooks/useCopy'

export function CodeBlock({ label, code }: { label: string; code: string }) {
  const { copied, copy } = useCopy()
  return (
    <div className="code">
      <div className="code__head">
        <span>{label}</span>
        <button className="copy" onClick={() => copy(code)} aria-label={`Copy ${label}`}>
          {copied ? <Check size={13} /> : <Copy size={13} />}
          <span aria-live="polite">{copied ? 'Copied' : 'Copy'}</span>
        </button>
      </div>
      <pre>
        <code>{code}</code>
      </pre>
    </div>
  )
}
