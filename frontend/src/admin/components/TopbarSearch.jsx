import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Search, X } from 'lucide-react'
import { searchAdmin } from '../../services/api'

export default function TopbarSearch({ open, onOpen, onClose }) {
  const navigate = useNavigate()
  const [text, setText] = useState('')
  const [result, setResult] = useState({ text: '' })
  const [active, setActive] = useState(0)
  const [expanded, setExpanded] = useState(false) // phones: the icon opens a full-width box
  const wanted = text.trim()

  useEffect(() => {
    if (wanted.length < 2) return
    let stale = false
    const timer = setTimeout(() => {
      searchAdmin(wanted)
        .then((data) => !stale && setResult({ text: wanted, groups: data.groups }))
        .catch((e) => !stale && setResult({ text: wanted, error: e.message }))
      setActive(0)
    }, 300)
    return () => { stale = true; clearTimeout(timer) }
  }, [wanted])

  const loading = result.text !== wanted
  const items = loading ? [] : (result.groups ?? []).flatMap((g) => g.items)
  const show = open && wanted.length >= 2

  function choose(item) {
    setText('')
    setExpanded(false)
    onClose()
    navigate(item.to)
  }

  function keys(e) {
    if (e.key === 'Escape') {
      e.preventDefault()
      setText('')
      setExpanded(false)
      onClose()
    } else if (items.length && (e.key === 'ArrowDown' || e.key === 'ArrowUp')) {
      e.preventDefault()
      setActive((i) => (i + (e.key === 'ArrowDown' ? 1 : items.length - 1)) % items.length)
    } else if (e.key === 'Enter' && items[active]) {
      e.preventDefault()
      choose(items[active])
    }
  }

  return (
    <div className={`top-search${expanded ? ' is-expanded' : ''}`}>
      <button type="button" className="top-icon search-toggle" aria-label={expanded ? 'Close search' : 'Search'} onClick={() => { setExpanded((v) => !v); onClose() }}>
        {expanded ? <X size={20} /> : <Search size={20} />}
      </button>
      <div className="search-field">
        <Search size={18} aria-hidden="true" />
        <input value={text} maxLength={100} placeholder="Search enquiries..." aria-label="Search enquiries" role="combobox"
          aria-expanded={show} aria-controls="search-results" aria-activedescendant={show && items[active] ? `result-${items[active].id}` : undefined}
          onChange={(e) => { setText(e.target.value); onOpen() }} onFocus={onOpen} onKeyDown={keys} />
        {show && <div className="top-panel search-panel" id="search-results" role="listbox">
          {loading && <p className="panel-note" role="status">Searching…</p>}
          {!loading && result.error && <p className="panel-note error">{result.error}</p>}
          {!loading && result.groups?.length === 0 && <p className="panel-note">No results</p>}
          {!loading && result.groups?.map((group) => (
            <div key={group.label} role="group" aria-label={group.label}>
              <p className="panel-group">{group.label}</p>
              {group.items.map((item) => (
                <button key={item.id} id={`result-${item.id}`} type="button" role="option" aria-selected={items[active]?.id === item.id}
                  className="panel-item" onMouseEnter={() => setActive(items.findIndex((i) => i.id === item.id))} onClick={() => choose(item)}>
                  <strong>{item.title}</strong><span>{item.detail}</span>
                </button>
              ))}
            </div>
          ))}
        </div>}
      </div>
    </div>
  )
}
