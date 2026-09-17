import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
// Raditail's token sheet. Imported before our own CSS so brand overrides win.
import 'raditail/theme/styles.css'
import './index.css'
import App from './App.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
