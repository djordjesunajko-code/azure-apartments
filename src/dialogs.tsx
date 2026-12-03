import { useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from 'react'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { interpolate } from './i18n'
import type { Dictionary } from './i18n/en'
import { Photo, photoNames } from './media'

export type ContactChannel = 'email' | 'phone' | 'chat'
export type Enquiry = { channel: ContactChannel; room?: number }

function Dialog({ titleId, className, close, children, onKeyDown }: {
  titleId: string
  className: string
  close: () => void
  children: ReactNode
  onKeyDown?: (event: KeyboardEvent<HTMLDialogElement>) => void
}) {
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const dialog = ref.current
    if (!dialog) return
    const opener = document.activeElement
    dialog.showModal()
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      dialog.close()
      document.body.style.overflow = previousOverflow
      if (opener instanceof HTMLElement) opener.focus({ preventScroll: true })
    }
  }, [])

  return (
    <dialog ref={ref} className={className} aria-labelledby={titleId}
      onCancel={(event) => { event.preventDefault(); close() }} onKeyDown={onKeyDown}
      onClick={(event) => { if (event.target === event.currentTarget) close() }}>
      {children}
    </dialog>
  )
}

export function Lightbox({ copy, index, select, close }: {
  copy: Dictionary
  index: number
  select: (index: number) => void
  close: () => void
}) {
  const start = useRef<{ x: number; y: number } | null>(null)
  const count = photoNames.length
  const move = (direction: number) => select((index + direction + count) % count)
  const photo = copy.gallery.photos[index]

  return (
    <Dialog titleId="lightbox-title" className="lightbox" close={close} onKeyDown={(event) => {
      if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
        event.preventDefault()
        move(event.key === 'ArrowLeft' ? -1 : 1)
      }
    }}>
      <h2 id="lightbox-title" className="sr-only">{copy.gallery.title}</h2>
      <button type="button" autoFocus className="icon-button lightbox-close" aria-label={copy.a11y.close} onClick={close}><X /></button>
      <figure className="lightbox-figure" onTouchStart={(event) => {
        const touch = event.touches[0]
        start.current = event.touches.length === 1 ? { x: touch.clientX, y: touch.clientY } : null
      }} onTouchCancel={() => { start.current = null }} onTouchEnd={(event) => {
        const origin = start.current
        start.current = null
        const touch = event.changedTouches[0]
        if (!origin || event.touches.length || !touch) return
        const dx = touch.clientX - origin.x
        if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(touch.clientY - origin.y) * 1.4) move(dx < 0 ? 1 : -1)
      }}>
        <Photo key={index} name={photoNames[index]} alt={photo.alt} sizes="(max-width: 680px) 94vw, 764px" loading="eager" />
        <figcaption aria-live="polite">
          <span>{photo.caption}</span>
          <span>{interpolate(copy.a11y.photoCount, { current: index + 1, total: count })}</span>
        </figcaption>
      </figure>
      <div className="lightbox-controls">
        <button type="button" className="icon-button lightbox-prev" aria-label={copy.a11y.previous} onClick={() => move(-1)}><ChevronLeft /></button>
        <button type="button" className="icon-button lightbox-next" aria-label={copy.a11y.next} onClick={() => move(1)}><ChevronRight /></button>
      </div>
    </Dialog>
  )
}

export function ContactDialog({ copy, enquiry, close }: {
  copy: Dictionary
  enquiry: Enquiry
  close: () => void
}) {
  const [status, setStatus] = useState('')
  const { contact } = copy
  const room = enquiry.room === undefined ? null : copy.stays.rooms[enquiry.room].name
  const message = room ? interpolate(contact.dialogRoom, { room }) : contact.dialogMessage

  async function copyExample() {
    try {
      await navigator.clipboard.writeText(message)
      setStatus(contact.copied)
    } catch {
      setStatus(contact.copyError)
    }
  }

  return (
    <Dialog titleId="enquiry-title" className="contact-dialog" close={close}>
      <div className="enquiry-content">
        <button type="button" autoFocus className="icon-button enquiry-close" onClick={close} aria-label={copy.a11y.close}><X /></button>
        <h2 id="enquiry-title">{contact.dialogTitle}</h2>
        <p>{interpolate(contact.dialogIntro, { channel: contact[enquiry.channel] })}</p>
        <blockquote>{message}</blockquote>
        <button type="button" className="button button-blue" onClick={copyExample}>{contact.copy}</button>
        <p className="copy-status" role="status">{status}</p>
      </div>
    </Dialog>
  )
}
