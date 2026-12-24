import { createContext, useContext, useMemo, useReducer, useEffect, useState } from 'react'
import useLocalStorage from '../hooks/useLocalStorage'
import { profile } from '../data/profile'

export const SECTION_IDS = ['experience', 'skills', 'work', 'education', 'contact']
const initialLayout = { order: SECTION_IDS, hidden: [] }

function layoutReducer(state, action) {
  switch (action.type) {
    case 'move': {
      const from = state.order.indexOf(action.id)
      const to = from + action.by
      if (to < 0 || to >= state.order.length) return state
      const order = [...state.order]
      ;[order[from], order[to]] = [order[to], order[from]]
      return { ...state, order }
    }
    case 'toggle':
      return {
        ...state,
        hidden: state.hidden.includes(action.id) ? state.hidden.filter((id) => id !== action.id) : [...state.hidden, action.id],
      }
    case 'reset':
      return initialLayout
    default:
      return state
  }
}

const EditorContext = createContext(null)
export const useEditor = () => useContext(EditorContext)

export function EditorProvider({ children }) {
  const [saved, setSaved] = useLocalStorage('ak-layout', initialLayout)
  // Ignore a saved layout that no longer matches the sections
  const valid = saved?.order?.length === SECTION_IDS.length && SECTION_IDS.every((id) => saved.order.includes(id))
  const [layout, dispatch] = useReducer(layoutReducer, valid ? saved : initialLayout)
  const [headline, setHeadline] = useLocalStorage('ak-headline', profile.headline)
  const [editing, setEditing] = useState(false)

  useEffect(() => setSaved(layout), [layout, setSaved])

  const value = useMemo(
    () => ({ layout, dispatch, headline, setHeadline, editing, setEditing }),
    [layout, headline, setHeadline, editing],
  )
  return <EditorContext.Provider value={value}>{children}</EditorContext.Provider>
}
