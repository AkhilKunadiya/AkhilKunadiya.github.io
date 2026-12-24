import { certificates, education } from '../data/profile'

export default function Education() {
  return (
    <div className="education">
      <ol>
        {education.map((e) => (
          <li key={e.school}>
            <h3>{e.course}</h3>
            <p>{e.school}</p>
            <p className="muted">{e.years}, {e.score}</p>
          </li>
        ))}
      </ol>
      <div>
        <h3>Certifications</h3>
        {certificates.map((c) => (
          <a className="cert" key={c.name} href={c.url} target="_blank" rel="noreferrer">
            <strong>{c.name}</strong>
            <span>{c.by}. View certificate</span>
          </a>
        ))}
      </div>
    </div>
  )
}
