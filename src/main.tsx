import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { HashRouter } from 'react-router-dom'

import '@fontsource/cormorant-garamond/400.css'
import '@fontsource/cormorant-garamond/500.css'
import '@fontsource/cormorant-garamond/400-italic.css'
import '@fontsource/cormorant-garamond/500-italic.css'
import '@fontsource/montserrat/400.css'
import '@fontsource/montserrat/500.css'
import '@fontsource/montserrat/600.css'
import 'lenis/dist/lenis.css'
import './styles/global.scss'

import { CartProvider } from '@/context/CartContext'
import { UiProvider } from '@/context/UiContext'
import App from './App'

if ('scrollRestoration' in history) history.scrollRestoration = 'manual'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <HashRouter>
      <UiProvider>
        <CartProvider>
          <App />
        </CartProvider>
      </UiProvider>
    </HashRouter>
  </StrictMode>,
)
