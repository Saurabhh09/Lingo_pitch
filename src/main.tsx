import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource-variable/manrope'
import './styles/tokens.css'
import './styles/base.css'
import './styles/motion.css'
import App from './App'
import { SITE_CONFIG } from './config/site'

// Dynamically attach og:url / canonical only when VITE_SITE_ORIGIN is explicitly configured.
if (SITE_CONFIG.siteOrigin) {
  const link = document.createElement('link')
  link.rel = 'canonical'
  link.href = `${SITE_CONFIG.siteOrigin}/`
  document.head.appendChild(link)

  const ogUrl = document.createElement('meta')
  ogUrl.setAttribute('property', 'og:url')
  ogUrl.content = `${SITE_CONFIG.siteOrigin}/`
  document.head.appendChild(ogUrl)

  const ogImg = document.createElement('meta')
  ogImg.setAttribute('property', 'og:image')
  ogImg.content = `${SITE_CONFIG.siteOrigin}/og-preview.svg`
  document.head.appendChild(ogImg)
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
