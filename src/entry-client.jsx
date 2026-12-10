import { createRoot, hydrateRoot } from 'react-dom/client'
import '@fontsource-variable/plus-jakarta-sans'
import '@fontsource-variable/noto-sans-devanagari'
import './styles.css'
import App from './App.jsx'
import { parseRoute } from './site.js'

const el = document.getElementById('root')
const route = parseRoute(window.location.pathname)
document.documentElement.lang = route.lang
// Built pages are already rendered; the dev server starts empty.
if (el.firstElementChild) hydrateRoot(el, <App route={route} />)
else createRoot(el).render(<App route={route} />)
