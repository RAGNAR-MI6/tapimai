// One place to change contact details.
export const PHONE_DISPLAY = '+91 96652 80444'
export const PHONE_TEL = '+919665280444'
export const WA_NUMBER = '919665280444'
// The exact pin supplied by the company. Opens in Google Maps with a Directions button.
export const MAP_URL = 'https://maps.app.goo.gl/vZCZdXsJMiBJWMRk9'
// Embedded map. Replace the query with the plant's latitude,longitude (e.g. '21.2345,74.1234') to pin it exactly.
export const MAP_EMBED = 'https://www.google.com/maps?q=' + encodeURIComponent('Daul, Shindkheda, Dhule, Maharashtra') + '&z=14&output=embed'
export const wa = (text) => `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`

export const LANGS = [
  { code: 'mr', label: 'मराठी' },
  { code: 'en', label: 'English' },
  { code: 'hi', label: 'हिंदी' },
]
export const SLUGS = ['khapli-health-benefits', 'khapli-cultivation-guide', 'direct-fpc-sourcing']
export const home = (lang) => (lang === 'en' ? '/' : `/${lang}/`)
export const postPath = (lang, slug) => `${home(lang)}blog/${slug}/`

export function parseRoute(pathname) {
  const parts = pathname.split('/').filter(Boolean)
  const lang = parts[0] === 'mr' || parts[0] === 'hi' ? parts.shift() : 'en'
  if (parts.length === 0 || parts[0] === 'index.html') return { lang, page: 'home' }
  if (parts[0] === 'blog' && SLUGS.includes(parts[1])) return { lang, page: 'post', slug: parts[1] }
  return { lang, page: '404' }
}
