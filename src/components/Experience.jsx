import { useRef, useState } from 'react'
import { roles } from '../data/profile'

export default function Experience() {
  const [current, setCurrent] = useState(0)
  const tabs = useRef([])
  const role = roles[current]

  const onKeyDown = (e) => {
    const step = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key]
    if (!step) return
    e.preventDefault()
    const next = (current + step + roles.length) % roles.length
    setCurrent(next)
    tabs.current[next].focus()
  }

  return (
    <div className="experience">
      <div className="timeline" role="tablist" aria-label="Roles" aria-orientation="vertical" onKeyDown={onKeyDown}>
        {roles.map((r, i) => (
          <button
            key={r.id}
            ref={(el) => (tabs.current[i] = el)}
            role="tab"
            id={`tab-${r.id}`}
            aria-controls="role-panel"
            aria-selected={i === current}
            tabIndex={i === current ? 0 : -1}
            onClick={() => setCurrent(i)}
          >
            <strong>{r.title}</strong>
            <span>{r.company}, {r.from} – {r.to}</span>
          </button>
        ))}
      </div>
      <div className="role" role="tabpanel" id="role-panel" aria-labelledby={`tab-${role.id}`} key={role.id}>
        <h3>{role.title} at {role.company}</h3>
        <p className="muted">{role.place}</p>
        <ul>{role.points.map((p) => <li key={p}>{p}</li>)}</ul>
      </div>
    </div>
  )
}
