import { createContext, useCallback, useContext, useRef, useState } from 'react'
import { createPortal } from 'react-dom'

const ToastContext = createContext(() => {})
export const useToast = () => useContext(ToastContext)

export function ToastProvider({ children }) {
  const [message, setMessage] = useState('')
  const timer = useRef()
  const show = useCallback((text) => {
    clearTimeout(timer.current)
    setMessage(text)
    timer.current = setTimeout(() => setMessage(''), 2600)
  }, [])

  return (
    <ToastContext.Provider value={show}>
      {children}
      {createPortal(<div className={`toast${message ? ' is-on' : ''}`} role="status">{message}</div>, document.body)}
    </ToastContext.Provider>
  )
}
