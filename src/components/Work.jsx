import { specialities } from '../data/profile'

export default function Work() {
  return (
    <dl className="work">
      {specialities.map((s) => (
        <div key={s.name}>
          <dt>{s.name}</dt>
          <dd>{s.text}</dd>
        </div>
      ))}
    </dl>
  )
}
