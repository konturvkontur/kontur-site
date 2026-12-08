import { useEffect } from 'react'
import { X } from 'lucide-react'

export type ModalContent = {
  title: string
  subtitle?: string
  text: string
  tags?: string[]
} | null

type InfoModalProps = {
  content: ModalContent
  onClose: () => void
}

export function InfoModal({ content, onClose }: InfoModalProps) {
  useEffect(() => {
    if (!content) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [content, onClose])

  if (!content) return null

  return (
    <div className="modal-root" role="dialog" aria-modal="true" aria-label={content.title}>
      <button type="button" className="modal-backdrop" onClick={onClose} aria-label="Закрыть окно" />
      <div className="modal-panel">
        <div className="flex items-start justify-between gap-4">
          <div>
            {content.subtitle && <p className="text-sm font-bold uppercase tracking-[0.16em] text-slate-500">{content.subtitle}</p>}
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900">{content.title}</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="wire-button min-w-[44px] px-3"
            aria-label="Закрыть"
          >
            <X className="h-5 w-5" aria-hidden />
          </button>
        </div>
        <p className="mt-5 text-base leading-8 text-slate-700">{content.text}</p>
        {content.tags?.length ? (
          <div className="mt-6 flex flex-wrap gap-2">
            {content.tags.map((tag) => (
              <span key={tag} className="border border-slate-300 bg-slate-100 px-3 py-1 text-xs font-bold text-slate-600">
                {tag}
              </span>
            ))}
          </div>
        ) : null}
      </div>
    </div>
  )
}
