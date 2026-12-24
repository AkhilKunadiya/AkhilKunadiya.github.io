import { useEditor } from '../context/EditorContext'
import useScrollSpy from '../hooks/useScrollSpy'
import { profile } from '../data/profile'

export const LABELS = { experience: 'Experience', skills: 'Skills', work: 'What I build', education: 'Education', contact: 'Contact' }

export default function Header({ theme, onTheme, onPalette }) {
  const { layout, editing, setEditing } = useEditor()
  const visible = layout.order.filter((id) => !layout.hidden.includes(id))
  const active = useScrollSpy(visible)

  return (
    <header className="topbar">
      <a className="brand" href="#top">{profile.name}</a>
      <nav aria-label="Sections">
        {visible.map((id) => (
          <a key={id} href={`#${id}`} aria-current={active === id ? 'true' : undefined}>{LABELS[id]}</a>
        ))}
      </nav>
      <div className="tools">
        <button className="btn quiet" onClick={onPalette} aria-label="Search the site (Ctrl+K)">Search <kbd>Ctrl K</kbd></button>
        <button className="btn quiet" onClick={onTheme}>{theme === 'dark' ? 'Light' : 'Dark'}</button>
        <button className="btn edit" aria-pressed={editing} onClick={() => setEditing(!editing)}>
          {editing ? 'Done editing' : 'Edit page'}
        </button>
      </div>
    </header>
  )
}
