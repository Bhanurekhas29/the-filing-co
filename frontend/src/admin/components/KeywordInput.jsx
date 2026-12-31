import { useState } from 'react'
import { X } from 'lucide-react'

// Keywords as chips. The value is stored as comma-separated text.
export default function KeywordInput({ id, value, onChange }) {
  const [text, setText] = useState('')
  const words = value ? value.split(', ') : []

  function add(raw) {
    const next = [...words]
    for (const word of raw.split(',').map((w) => w.trim().slice(0, 50))) {
      const repeated = next.some((w) => w.toLowerCase() === word.toLowerCase())
      if (word && !repeated && [...next, word].join(', ').length <= 500) next.push(word)
    }
    onChange(next.join(', '))
    setText('')
  }

  return (
    <div className="keyword-box">
      {words.map((word) => (
        <span key={word} className="keyword">
          {word}
          <button type="button" aria-label={`Remove ${word}`} onClick={() => onChange(words.filter((w) => w !== word).join(', '))}><X size={14} /></button>
        </span>
      ))}
      <input id={id} value={text} placeholder="Type and press Enter"
        onChange={(e) => (e.target.value.includes(',') ? add(e.target.value) : setText(e.target.value))}
        onKeyDown={(e) => {
          if (e.key === 'Enter') { e.preventDefault(); add(text) }
          else if (e.key === 'Backspace' && !text && words.length) onChange(words.slice(0, -1).join(', '))
        }}
        onBlur={() => text.trim() && add(text)} />
    </div>
  )
}
