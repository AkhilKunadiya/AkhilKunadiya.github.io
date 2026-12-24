import { useMemo, useState } from 'react'
import { roles, skillGroups, skillPatterns } from '../data/profile'

export default function Skills() {
  const [selected, setSelected] = useState('Vue.js')

  // Every experience bullet that mentions the chosen skill
  const evidence = useMemo(
    () => roles
      .map((r) => ({ ...r, matches: r.points.filter((p) => skillPatterns[selected]?.test(p)) }))
      .filter((r) => r.matches.length),
    [selected],
  )

  return (
    <div className="skills">
      <div>
        {skillGroups.map((group) => (
          <div className="group" key={group.name}>
            <h3>{group.name}</h3>
            <ul>
              {group.skills.map((skill) => (
                <li key={skill}>
                  <button
                    className={`chip${skillPatterns[skill] ? ' has-proof' : ''}`}
                    aria-pressed={skill === selected}
                    onClick={() => setSelected(skill)}
                  >
                    {skill}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <aside className="evidence" aria-live="polite">
        <h3>{selected} at work</h3>
        {evidence.length ? evidence.map((r) => (
          <div key={r.id}>
            <h4>{r.title}, {r.company}</h4>
            <ul>{r.matches.map((m) => <li key={m}>{m}</li>)}</ul>
          </div>
        )) : <p className="muted">Part of my toolkit. Ask me how I’ve used it.</p>}
        <p className="muted small">Skills with a dot link to work experience.</p>
      </aside>
    </div>
  )
}
