import { useCallback, useEffect, useMemo, useState } from 'react'
import CommandPalette from './components/CommandPalette'
import Contact from './components/Contact'
import Education from './components/Education'
import Experience from './components/Experience'
import Header, { LABELS } from './components/Header'
import Hero from './components/Hero'
import Rendering from './components/Rendering'
import Skills from './components/Skills'
import Work from './components/Work'
import { useEditor } from './context/EditorContext'
import { profile } from './data/profile'
import useFlip from './hooks/useFlip'
import useHotkey from './hooks/useHotkey'
import useLocalStorage from './hooks/useLocalStorage'

// Like a CMS: each id maps to the component that renders it
const registry = {
  experience: { name: 'Experience', title: 'Experience', Component: Experience },
  skills: { name: 'Skills', title: 'Skills', Component: Skills },
  work: { name: 'Work', title: 'What I build', Component: Work },
  education: { name: 'Education', title: 'Education', Component: Education },
  contact: { name: 'Contact', title: 'Contact', Component: Contact },
}

export default function App() {
  const { layout, dispatch, editing, setEditing, setHeadline } = useEditor()
  const systemDark = window.matchMedia('(prefers-color-scheme: dark)').matches
  const [theme, setTheme] = useLocalStorage('ak-theme', systemDark ? 'dark' : 'light')
  const [palette, setPalette] = useState(false)
  const { register, snapshot } = useFlip(layout.order)

  useEffect(() => { document.documentElement.dataset.theme = theme }, [theme])

  const toggleTheme = useCallback(() => setTheme((t) => (t === 'dark' ? 'light' : 'dark')), [setTheme])
  useHotkey('k', useCallback(() => setPalette((o) => !o), []))

  const commands = useMemo(() => [
    ...layout.order.filter((id) => !layout.hidden.includes(id)).map((id) => ({
      label: `Go to ${LABELS[id]}`,
      run: () => document.getElementById(id).scrollIntoView(),
    })),
    { label: 'Switch light or dark theme', run: toggleTheme },
    { label: editing ? 'Done editing' : 'Edit page', run: () => setEditing(!editing) },
    { label: 'Send an email', run: () => { window.location.href = `mailto:${profile.email}` } },
    { label: 'Open GitHub', run: () => window.open(profile.github, '_blank', 'noreferrer') },
    { label: 'Open LinkedIn', run: () => window.open(profile.linkedin, '_blank', 'noreferrer') },
  ], [layout, editing, setEditing, toggleTheme])

  const move = (id, by) => { snapshot(); dispatch({ type: 'move', id, by }) }
  const reset = () => { snapshot(); dispatch({ type: 'reset' }); setHeadline(profile.headline) }

  return (
    <>
      <Header theme={theme} onTheme={toggleTheme} onPalette={() => setPalette(true)} />
      {editing && (
        <div className="editbar">
          <p>You’re editing this page. Click the headline to rewrite it, or move and hide sections. Changes stay in this browser.</p>
          <button className="btn" onClick={reset}>Reset page</button>
        </div>
      )}
      <main>
        <Hero />
        {layout.order.map((id, i) => {
          const { name, title, Component } = registry[id]
          const hidden = layout.hidden.includes(id)
          if (hidden && !editing) return null
          return (
            <section key={id} id={id} ref={register(id)} className={hidden ? 'is-hidden' : ''}>
              <Rendering
                name={`<${name} />`}
                controls={
                  <>
                    <button onClick={() => move(id, -1)} disabled={i === 0}>Move up</button>
                    <button onClick={() => move(id, 1)} disabled={i === layout.order.length - 1}>Move down</button>
                    <button onClick={() => dispatch({ type: 'toggle', id })}>{hidden ? 'Show' : 'Hide'}</button>
                  </>
                }
              >
                <h2>{title}</h2>
                <Component />
              </Rendering>
            </section>
          )
        })}
      </main>
      <footer>{profile.name}, {profile.role.toLowerCase()}. Built with React and Vite.</footer>
      <CommandPalette open={palette} onClose={() => setPalette(false)} commands={commands} />
    </>
  )
}
