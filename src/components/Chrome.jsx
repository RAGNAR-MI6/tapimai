import { useState } from 'react'
import { LANGS, PHONE_DISPLAY, PHONE_TEL, MAP_URL, home, postPath, wa } from '../site.js'
import { Chat, Phone, Menu, Close } from './Icons.jsx'

const SECTIONS = ['about', 'crops', 'buyers', 'farmers', 'blog', 'contact']

export function Header({ lang, t, route }) {
  const [open, setOpen] = useState(false)
  const base = home(lang)
  const switchTo = (code) => (route.page === 'post' ? postPath(code, route.slug) : home(code))
  const links = [['', t.nav.home], ...SECTIONS.map((id) => [`#${id}`, t.nav[id]])]
  return (
    <header className="header">
      <div className="utility">
        <div className="wrap utility-row">
          <p className="utility-text">{t.utility}</p>
          <nav className="langs" aria-label={t.nav.lang}>
            {LANGS.map((l) => (
              <a key={l.code} href={switchTo(l.code)} lang={l.code} aria-current={l.code === lang ? 'true' : undefined}>{l.label}</a>
            ))}
          </nav>
          <a className="utility-phone" href={`tel:${PHONE_TEL}`}><Phone />{PHONE_DISPLAY}</a>
          <a className="btn btn-wa btn-sm utility-wa" href={wa(t.quote.msg)} target="_blank" rel="noopener noreferrer"><Chat />{t.cta.wa}</a>
        </div>
      </div>
      <div className="navbar">
        <div className="wrap navbar-row">
          <a className="brand" href={base}>
            <img src="/images/logo.webp" alt="" width="56" height="56" />
            <span><strong>{t.short}</strong><small>{t.place}</small></span>
          </a>
          <nav id="main-nav" className={`mainnav${open ? ' is-open' : ''}`} aria-label={t.nav.menu}>
            {links.map(([hash, label]) => <a key={hash} href={base + hash} onClick={() => setOpen(false)}>{label}</a>)}
          </nav>
          <a className="btn btn-primary btn-sm nav-cta" href={`${base}#contact`}>{t.cta.quote}</a>
          <button type="button" className="menu-btn" aria-expanded={open} aria-controls="main-nav" onClick={() => setOpen(!open)}>
            {open ? <Close /> : <Menu />}<span className="sr-only">{open ? t.nav.close : t.nav.menu}</span>
          </button>
        </div>
      </div>
    </header>
  )
}

export function Footer({ lang, t }) {
  const base = home(lang)
  return (
    <footer className="footer">
      <div className="wrap footer-grid">
        <div>
          <div className="footer-brand">
            <img src="/images/logo.webp" alt={`${t.short} logo`} width="88" height="88" loading="lazy" />
            <strong>{t.name}</strong>
          </div>
          <p className="footer-tagline">{t.tagline}</p>
        </div>
        <nav aria-label={t.footer.links}>
          <h2>{t.footer.links}</h2>
          {SECTIONS.map((id) => <a key={id} href={`${base}#${id}`}>{t.nav[id]}</a>)}
        </nav>
        <div>
          <h2>{t.footer.contact}</h2>
          <p>{t.address}</p>
          <a href={`tel:${PHONE_TEL}`}>{PHONE_DISPLAY}</a>
          <a href={MAP_URL} target="_blank" rel="noopener noreferrer">{t.footer.map}</a>
        </div>
      </div>
      <p className="wrap copyright">© {__YEAR__} {t.name} {t.footer.rights}</p>
    </footer>
  )
}

export function MobileBar({ t }) {
  return (
    <div className="mobilebar">
      <a className="btn btn-primary" href={`tel:${PHONE_TEL}`} aria-label={`${t.cta.call} ${PHONE_DISPLAY}`}><Phone /><span>{t.cta.call}<small>{PHONE_DISPLAY}</small></span></a>
      <a className="btn btn-wa" href={wa(t.quote.msg)} target="_blank" rel="noopener noreferrer"><Chat />{t.cta.wa}</a>
    </div>
  )
}
