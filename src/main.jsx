import React from 'react'
import { createRoot } from 'react-dom/client'
import { Capacitor } from '@capacitor/core'
import '@fontsource/plus-jakarta-sans/400.css'
import '@fontsource/plus-jakarta-sans/500.css'
import '@fontsource/plus-jakarta-sans/600.css'
import '@fontsource/plus-jakarta-sans/700.css'
import '@fontsource/plus-jakarta-sans/800.css'
import App from './App'
import './styles.css'

// The website and the APK intentionally use different layouts.
// Add ?native=1 in a browser to preview the APK layout.
const native = Capacitor.isNativePlatform() || new URLSearchParams(window.location.search).has('native')
document.documentElement.dataset.platform = native ? 'app' : 'web'

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
