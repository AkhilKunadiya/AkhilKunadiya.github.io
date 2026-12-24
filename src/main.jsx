import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource-variable/bricolage-grotesque'
import '@fontsource-variable/instrument-sans'
import './styles.css'
import App from './App'
import { EditorProvider } from './context/EditorContext'
import { ToastProvider } from './context/ToastContext'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <EditorProvider>
      <ToastProvider>
        <App />
      </ToastProvider>
    </EditorProvider>
  </StrictMode>,
)
