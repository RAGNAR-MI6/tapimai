// One place to change contact details.
export const PHONE_DISPLAY = '+91 96652 80444'
export const PHONE_TEL = '+919665280444'
export const WA_NUMBER = '919665280444'
// The exact pin supplied by the company. Opens in Google Maps with a Directions button.
export const MAP_URL = 'https://maps.app.goo.gl/5buEsmiioKnuZ3nRA'
// Plant coordinates from the Google Maps link above.
export const MAP_EMBED = 'https://www.google.com/maps?q=21.33543,74.6015735&z=17&output=embed'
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
