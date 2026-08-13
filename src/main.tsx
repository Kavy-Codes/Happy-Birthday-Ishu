import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import '@fontsource/cormorant-garamond/400.css'
import '@fontsource/cormorant-garamond/400-italic.css'
import '@fontsource/cormorant-garamond/500.css'
import '@fontsource/cormorant-garamond/600.css'
import '@fontsource/jost/300.css'
import '@fontsource/jost/400.css'
import '@fontsource/jost/500.css'
import '@fontsource/caveat/400.css'
import '@fontsource/caveat/600.css'

import './styles/globals.css'
import './styles/theme.css'
import './styles/animations.css'

import { App } from './app/App'
import { SaveProvider } from './app/providers'
import { ToastProvider } from './components/ui/Toast'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <SaveProvider>
      <ToastProvider>
        <App />
      </ToastProvider>
    </SaveProvider>
  </StrictMode>,
)
