import { useEffect, useRef, useState } from 'react'
import { Check, Copy, Mail, Phone } from 'lucide-react'
import { getFloating } from '../services/api'
import './floating.css'

const DRAG_FROM = 8 // pixels a finger must move before it counts as a drag, not a tap
const touchLayout = '(max-width: 767px), (pointer: coarse)'

const WhatsAppIcon = () => (
  <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M3 21l1.7-5A9 9 0 1 1 8 19.3z" />
    <path d="M9 8.5c-.5.5-.7 1.3-.3 2.300.9 2.200 2.500 3.800 4.700 4.700 1 .4 1.800.2 2.300-.3l.4-.8-2.100-1.100-.9.9c-1.300-.5-2.300-1.500-2.800-2.800l.9-.9-1.100-2.100z" fill="currentColor" stroke="none" />
  </svg>
)

export default function FloatingIcons() {
  const [data, setData] = useState(null)
  const [position, setPosition] = useState(null) // null = the usual corner; not saved
  const [menu, setMenu] = useState(null) // the email choices, while open
  const [copied, setCopied] = useState(false)
  const box = useRef(null)
  const mailButton = useRef(null)
  const drag = useRef(null)
  const dragged = useRef(false)

  useEffect(() => {
    getFloating().then((result) => setData(result.floating)).catch(() => {})
  }, [])

  const inside = (left, top) => {
    const { offsetWidth: width, offsetHeight: height } = box.current
    const page = document.documentElement
    return {
      left: Math.min(Math.max(left, 4), page.clientWidth - width - 4),
      top: Math.min(Math.max(top, 4), window.innerHeight - height - 4),
    }
  }

  // Turning the phone must not leave the buttons off screen.
  useEffect(() => {
    const keep = () => setPosition((p) => p && inside(p.left, p.top))
    window.addEventListener('resize', keep)
    return () => window.removeEventListener('resize', keep)
  }, [])

  // Escape or a tap elsewhere closes the email choices.
  useEffect(() => {
    if (!menu) return
    const key = (e) => { if (e.key === 'Escape') { setMenu(null); mailButton.current.focus() } }
    const away = (e) => { if (!box.current.contains(e.target)) setMenu(null) }
    document.addEventListener('keydown', key)
    document.addEventListener('pointerdown', away)
    return () => {
      document.removeEventListener('keydown', key)
      document.removeEventListener('pointerdown', away)
    }
  }, [menu])

  if (!data) return null
  const { whatsapp_visible: wa, call_visible: call, email_visible: mail } = data
  if (!wa && !call && !mail) return null

  function down(event) {
    dragged.current = false
    if (!window.matchMedia(touchLayout).matches || !event.isPrimary) return
    const rect = box.current.getBoundingClientRect()
    drag.current = { x: event.clientX, y: event.clientY, left: rect.left, top: rect.top }
  }
  function move(event) {
    const start = drag.current
    if (!start) return
    const dx = event.clientX - start.x
    const dy = event.clientY - start.y
    if (!dragged.current) {
      if (Math.hypot(dx, dy) < DRAG_FROM) return
      dragged.current = true
      setMenu(null)
      box.current.setPointerCapture(event.pointerId)
    }
    setPosition(inside(start.left + dx, start.top + dy))
  }
  const end = () => { drag.current = null }
  // A drag never opens the link; a tap or the keyboard still does.
  const click = (event) => {
    if (dragged.current && event.detail) { event.preventDefault(); event.stopPropagation() }
  }

  // The choices open towards the middle of the screen, wherever the buttons were dragged.
  function toggleMenu() {
    if (menu) { setMenu(null); return }
    const rect = mailButton.current.getBoundingClientRect()
    setCopied(false)
    setMenu({ right: rect.left > window.innerWidth / 2, down: rect.top < 120 })
  }
  async function copy() {
    try {
      await navigator.clipboard.writeText(data.email_address)
    } catch {
      // Clipboard access needs https; this older way works without it.
      const field = document.createElement('textarea')
      field.value = data.email_address
      document.body.append(field)
      field.select()
      document.execCommand('copy')
      field.remove()
    }
    setCopied(true)
  }
  const gmail = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(data.email_address)}`

  const text = data.whatsapp_message ? `?text=${encodeURIComponent(data.whatsapp_message)}` : ''

  return (
    <div ref={box} className="floating" style={position ? { ...position, right: 'auto', bottom: 'auto' } : undefined}
      onPointerDown={down} onPointerMove={move} onPointerUp={end} onPointerCancel={end} onClickCapture={click}>
      {wa && <a className="float-btn whatsapp" href={`https://wa.me/${data.whatsapp_number.replace(/\D/g, '')}${text}`} target="_blank" rel="noopener" draggable={false} aria-label="Chat on WhatsApp"><WhatsAppIcon /></a>}
      {call && <a className="float-btn call" href={`tel:${data.call_number}`} draggable={false} aria-label="Call us"><Phone size={24} aria-hidden="true" /></a>}
      {mail && (
        <div className="float-mail">
          <button ref={mailButton} type="button" className="float-btn mail" onClick={toggleMenu} aria-label="Email us" aria-expanded={!!menu}><Mail size={24} aria-hidden="true" /></button>
          {menu && (
            <div className={`float-menu${menu.right ? ' to-left' : ' to-right'}${menu.down ? ' down' : ''}`}>
              <a href={gmail} target="_blank" rel="noopener" onClick={() => setMenu(null)}><Mail size={18} aria-hidden="true" />Gmail</a>
              <button type="button" onClick={copy}>{copied ? <Check size={18} aria-hidden="true" /> : <Copy size={18} aria-hidden="true" />}<span role="status">{copied ? 'Copied' : 'Copy email'}</span></button>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
