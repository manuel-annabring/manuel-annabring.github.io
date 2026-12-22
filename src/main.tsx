import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App'
import { loadDebugControls } from './utils/debugControls'

// with #debug in the URL, the debug panel is loaded before anything renders
loadDebugControls().finally(() => {
  createRoot(document.getElementById('root')!).render(
    <StrictMode>
      <App />
    </StrictMode>,
  )
})
