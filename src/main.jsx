import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import HealthGuardAI from './HealthGuardAI.jsx'


createRoot(document.getElementById('root')).render(
  //<StrictMode>
   <HealthGuardAI />
  //</StrictMode>,
)
