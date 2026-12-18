import { ArrowUpRight } from 'lucide-react'
import { notes } from '@/data/notes'
import { Section } from '@/components/ui/Section'

export function Notes() {
  const planned = notes.every((n) => n.status === 'planned')
  return (
    <Section
      id="notes" num="06" eyebrow="Engineering notes" title="What I’m studying and writing up."
      lead={planned ? 'Topics, not published articles. Each entry becomes a link once the write-up exists.' : undefined}
    >
      <ol className="notes-list">
        {notes.map((n, i) => (
          <li key={n.title}>
            <span className="notes-list__i">{String(i + 1).padStart(2, '0')}</span>
            <div>
              <h3>{n.title}</h3>
              <p>{n.summary}</p>
              {n.href && <a href={n.href} className="icon-link small">Read <ArrowUpRight size={14} aria-hidden /></a>}
            </div>
          </li>
        ))}
      </ol>
    </Section>
  )
}
