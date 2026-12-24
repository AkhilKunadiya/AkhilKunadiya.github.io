import { useEffect, useRef, useState } from 'react'

/** Keyboard-first search over actions. Uses the native dialog for focus handling. */
export default function CommandPalette({ open, onClose, commands }) {
  const dialog = useRef(null)
  const [query, setQuery] = useState('')
  const [index, setIndex] = useState(0)
  const results = commands.filter((c) => c.label.toLowerCase().includes(query.toLowerCase()))

  useEffect(() => {
    if (open) {
      setQuery('')
      setIndex(0)
      dialog.current.showModal()
    } else dialog.current.close()
  }, [open])

  const run = (command) => {
    dialog.current.close()
    onClose()
    command.run()
  }

  const onKeyDown = (e) => {
    if (e.key === 'ArrowDown') { e.preventDefault(); setIndex((i) => Math.min(i + 1, results.length - 1)) }
    if (e.key === 'ArrowUp') { e.preventDefault(); setIndex((i) => Math.max(i - 1, 0)) }
    if (e.key === 'Enter' && results[index]) { e.preventDefault(); run(results[index]) }
  }

  return (
    <dialog ref={dialog} className="palette" onClose={onClose} onClick={(e) => e.target === dialog.current && onClose()}>
      <input
        autoFocus
        value={query}
        onChange={(e) => { setQuery(e.target.value); setIndex(0) }}
        onKeyDown={onKeyDown}
        placeholder="Type a section or action"
        aria-label="Search sections and actions"
      />
      <ul>
        {results.map((c, i) => (
          <li key={c.label}>
            <button className={i === index ? 'is-active' : ''} onMouseEnter={() => setIndex(i)} onClick={() => run(c)}>{c.label}</button>
          </li>
        ))}
        {!results.length && <li className="muted none">Nothing matches. Try “skills” or “email”.</li>}
      </ul>
    </dialog>
  )
}
