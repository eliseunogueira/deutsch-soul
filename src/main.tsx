import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'

// Set dark mode as default
function initTheme() {
  const root = window.document.documentElement;
  // For dark mode by default, we use 'dark' class
  // Users can toggle via system preference (handled by CSS media query)
  // Or we could force dark: root.classList.add('dark');
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)