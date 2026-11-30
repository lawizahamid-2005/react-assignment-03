// Ye file sab se pehle chalti hai - App ko #root div mein dikhati hai
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'

// Pehle Bootstrap ki CSS, phir hamari apni CSS (taa ke hamari CSS jeet jaye)
import 'bootstrap/dist/css/bootstrap.min.css'
import './index.css'
import './App.css'

import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
)
