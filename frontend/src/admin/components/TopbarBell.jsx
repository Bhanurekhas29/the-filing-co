import { useCallback, useEffect, useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Bell, Volume2, VolumeX } from 'lucide-react'
import { getNotifications, markAllRead } from '../../services/api'

const SOUND_KEY = 'admin.enquirySound'

// A short two-note chime, made by the browser so no sound file is needed.
let audio
function chime() {
  audio ??= new AudioContext()
  audio.resume()
  ;[880, 1175].forEach((pitch, i) => {
    const tone = audio.createOscillator()
    const volume = audio.createGain()
    const start = audio.currentTime + i * 0.16
    tone.frequency.value = pitch
    volume.gain.setValueAtTime(0.15, start)
    volume.gain.exponentialRampToValueAtTime(0.001, start + 0.3)
    tone.connect(volume).connect(audio.destination)
    tone.start(start)
    tone.stop(start + 0.3)
  })
}

export default function TopbarBell({ open, canEdit, onToggle, onClose }) {
  const navigate = useNavigate()
  const [data, setData] = useState({ count: 0, items: [] })
  const [sound, setSound] = useState(() => localStorage.getItem(SOUND_KEY) !== '0')
  const [error, setError] = useState('')
  const newest = useRef(null)
  const soundOn = useRef(sound)
  soundOn.current = sound

  const load = useCallback(() => {
    getNotifications().then((result) => {
      const top = result.items[0]?.id ?? 0
      if (newest.current !== null && top > newest.current) {
        if (soundOn.current) chime()
        window.dispatchEvent(new Event('enquiries:new'))
      }
      newest.current = Math.max(top, newest.current ?? 0)
      setData(result)
      setError('')
    }).catch((e) => setError(e.message))
  }, [])

  useEffect(() => {
    load()
    const timer = setInterval(load, 30000)
    window.addEventListener('enquiries:changed', load)
    return () => {
      clearInterval(timer)
      window.removeEventListener('enquiries:changed', load)
    }
  }, [load])

  function toggleSound() {
    const next = !sound
    setSound(next)
    localStorage.setItem(SOUND_KEY, next ? '1' : '0')
    if (next) chime() // lets you hear it, and lets the browser allow sound later
  }

  async function readAll() {
    try {
      await markAllRead()
      load()
      window.dispatchEvent(new Event('enquiries:new'))
    } catch (e) {
      setError(e.message)
    }
  }

  return (
    <div className="top-menu">
      <button type="button" className="top-icon" aria-expanded={open} aria-label={`New enquiries: ${data.count} unread`} title="New enquiries" onClick={() => { onToggle(); load() }}>
        <Bell size={20} />
        {data.count > 0 && <span key={data.count} className="badge">{data.count > 99 ? '99+' : data.count}</span>}
      </button>
      {open && <div className="top-panel bell-panel">
        <header>
          <h2>New enquiries</h2>
          {canEdit && <button type="button" className="panel-link" disabled={!data.count} onClick={readAll}>Mark all as read</button>}
          <button type="button" className="top-icon" onClick={toggleSound} aria-pressed={sound} aria-label={sound ? 'Sound is on' : 'Sound is off'} title={sound ? 'Sound on' : 'Sound off'}>
            {sound ? <Volume2 size={18} /> : <VolumeX size={18} />}
          </button>
        </header>
        {error && <p className="panel-note error">{error}</p>}
        {!error && data.items.length === 0 && <p className="panel-note">You’re all caught up. No new enquiries.</p>}
        {data.items.map((item) => (
          <button key={item.id} type="button" className="panel-item" onClick={() => { onClose(); navigate(`/admin/enquiries?open=${item.id}`) }}>
            <strong>{item.name}</strong><span>{item.message}</span><small>{item.time}</small>
          </button>
        ))}
        <Link className="panel-all" to="/admin/enquiries" onClick={onClose}>View all enquiries</Link>
      </div>}
    </div>
  )
}
