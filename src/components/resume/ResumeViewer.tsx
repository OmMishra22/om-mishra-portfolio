import { trackEvent } from '@/lib/analytics'
import { Download, Minus, Plus, RotateCcw, X } from 'lucide-react'
import type { PDFDocumentProxy } from 'pdfjs-dist'
import { useCallback, useEffect, useRef, useState } from 'react'
import workerUrl from 'pdfjs-dist/build/pdf.worker.min.mjs?url'

const LEVELS = [0.6, 0.8, 1, 1.25, 1.5, 2, 3]
const DEFAULT_LEVEL = 2

interface Props { src: string; fileName: string; onClose: () => void }

function PdfPage({ doc, n, width }: { doc: PDFDocumentProxy; n: number; width: number }) {
  const ref = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    let dead = false
    let task: { cancel: () => void; promise: Promise<unknown> } | null = null
    ;(async () => {
      const page = await doc.getPage(n)
      const canvas = ref.current
      if (dead || !canvas) return
      const base = page.getViewport({ scale: 1 })
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      const vp = page.getViewport({ scale: (width / base.width) * dpr })
      canvas.width = Math.floor(vp.width)
      canvas.height = Math.floor(vp.height)
      canvas.style.width = `${width}px`
      canvas.style.height = `${Math.floor(vp.height / dpr)}px`
      const ctx = canvas.getContext('2d')
      if (!ctx) return
      task = page.render({ canvasContext: ctx, viewport: vp })
      try { await task.promise } catch { /* render cancelled */ }
    })()
    return () => { dead = true; task?.cancel() }
  }, [doc, n, width])
  return <canvas ref={ref} className="rv__page" role="img" aria-label={`Resume, page ${n}`} />
}

export default function ResumeViewer({ src, fileName, onClose }: Props) {
  const [doc, setDoc] = useState<PDFDocumentProxy | null>(null)
  const [failed, setFailed] = useState(false)
  const [level, setLevel] = useState(DEFAULT_LEVEL)
  const [boxW, setBoxW] = useState(0)
  const [current, setCurrent] = useState(1)
  const panelRef = useRef<HTMLDivElement>(null)
  const scrollRef = useRef<HTMLDivElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)

  // load the document (pdf.js is only fetched when the viewer opens)
  useEffect(() => {
    let dead = false
    let loaded: PDFDocumentProxy | null = null
    ;(async () => {
      try {
        const pdfjs = await import('pdfjs-dist')
        pdfjs.GlobalWorkerOptions.workerSrc = workerUrl
        loaded = await pdfjs.getDocument(src).promise
        if (!dead) setDoc(loaded)
      } catch {
        if (!dead) setFailed(true)
      }
    })()
    return () => { dead = true; void loaded?.destroy() }
  }, [src])

  // measure available width
  useEffect(() => {
    const el = scrollRef.current
    if (!el) return
    const ro = new ResizeObserver(() => setBoxW(el.clientWidth))
    ro.observe(el)
    setBoxW(el.clientWidth)
    return () => ro.disconnect()
  }, [])

  // body scroll lock + initial focus
  useEffect(() => {
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()
    return () => { document.body.style.overflow = prev }
  }, [])

  const onKeyDown = useCallback((e: React.KeyboardEvent) => {
    if (e.key === 'Escape') { e.stopPropagation(); onClose(); return }
    if (e.key !== 'Tab' || !panelRef.current) return
    const f = Array.from(panelRef.current.querySelectorAll<HTMLElement>('button:not([disabled]), a[href]'))
    if (!f.length) return
    const first = f[0], last = f[f.length - 1]
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus() }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus() }
  }, [onClose])

  const onScroll = () => {
    const el = scrollRef.current
    if (!el || !doc) return
    const pages = Array.from(el.querySelectorAll<HTMLElement>('[data-page]'))
    const mid = el.scrollTop + el.clientHeight / 3
    let n = 1
    pages.forEach((p, i) => { if (p.offsetTop <= mid) n = i + 1 })
    setCurrent(n)
  }

  const base = Math.min(boxW - (boxW < 640 ? 16 : 48), 860)
  const width = Math.max(200, Math.round(base * LEVELS[level]))
  const total = doc?.numPages ?? 0

  return (
    <div className="rv" role="presentation" onMouseDown={(e) => { if (e.target === e.currentTarget) onClose() }}>
      <div className="rv__panel" role="dialog" aria-modal="true" aria-label="Resume preview" ref={panelRef} onKeyDown={onKeyDown}>
        <div className="rv__bar">
          <div className="rv__title">
            <span className="mono">{fileName}</span>
            {total > 0 && <span className="tag" aria-live="polite">Page {current} / {total}</span>}
          </div>
          <div className="rv__tools" role="group" aria-label="Zoom">
            <button className="rv__btn" onClick={() => setLevel((l) => Math.max(0, l - 1))} disabled={level === 0} aria-label="Zoom out"><Minus size={16} /></button>
            <span className="rv__zoom" aria-live="polite">{Math.round(LEVELS[level] * 100)}%</span>
            <button className="rv__btn" onClick={() => setLevel((l) => Math.min(LEVELS.length - 1, l + 1))} disabled={level === LEVELS.length - 1} aria-label="Zoom in"><Plus size={16} /></button>
            <button className="rv__btn" onClick={() => setLevel(DEFAULT_LEVEL)} aria-label="Reset zoom"><RotateCcw size={15} /></button>
          </div>
          <div className="rv__tools">
            <a className="btn btn--sm" href={src} download={fileName} onClick={() => trackEvent('resume_download', { location: 'resume_viewer' })}><Download size={14} aria-hidden /> Download</a>
            <button ref={closeRef} className="rv__btn rv__btn--close" onClick={onClose} aria-label="Close resume preview"><X size={18} /></button>
          </div>
        </div>
        <div className="rv__scroll" ref={scrollRef} onScroll={onScroll} tabIndex={0} aria-label="Resume pages">
          {failed ? (
            <div className="rv__msg">
              <p>The preview couldn’t be loaded in this browser.</p>
              <a className="btn btn--primary" href={src} download={fileName} onClick={() => trackEvent('resume_download', { location: 'resume_viewer' })}><Download size={16} aria-hidden /> Download the PDF instead</a>
            </div>
          ) : !doc ? (
            <div className="rv__msg" role="status">Loading resume…</div>
          ) : (
            <div className="rv__pages">
              {Array.from({ length: doc.numPages }, (_, i) => (
                <div key={`${i}-${width}`} data-page className="rv__sheet"><PdfPage doc={doc} n={i + 1} width={width} /></div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
