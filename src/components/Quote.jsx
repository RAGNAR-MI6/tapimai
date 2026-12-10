import { useState } from 'react'
import { CROPS } from '../crops.js'
import { wa } from '../site.js'
import { Chat } from './Icons.jsx'

const PRESETS = [20, 100, 200, 500]

export default function Quote({ lang, t }) {
  const q = t.quote
  const [form, setForm] = useState({ crop: 'khapli', bags: '100', city: '', name: '', phone: '' })
  const [status, setStatus] = useState('idle')
  const set = (key) => (e) => { setForm({ ...form, [key]: e.target.value }); setStatus('idle') }

  const bags = Math.max(0, Math.floor(Number(form.bags) || 0))
  const tonnes = (bags * 50) / 1000
  const fmt = (n) => n.toLocaleString(lang === 'en' ? 'en-IN' : `${lang}-IN`, { maximumFractionDigits: 2 })
  const cropName = CROPS.find((c) => c.id === form.crop)[lang]
  const message = [
    q.msg,
    `${q.crop}: ${cropName}`,
    bags && `${q.bags}: ${bags} (${tonnes} MT)`,
    form.city && `${q.city}: ${form.city}`,
    form.name && `${q.name}: ${form.name}`,
  ].filter(Boolean).join('\n')

  async function submit(e) {
    e.preventDefault()
    const phone = form.phone.replace(/\D/g, '').replace(/^(91|0)(?=\d{10}$)/, '')
    if (!form.name.trim() || phone.length !== 10) return setStatus('need')
    setStatus('sending')
    try {
      const body = new URLSearchParams(new FormData(e.target)).toString()
      const res = await fetch('/', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body })
      setStatus(res.ok ? 'ok' : 'fail')
    } catch {
      setStatus('fail')
    }
  }

  return (
    <section id="contact" className="section quote-section">
      <div className="wrap quote">
        <div className="quote-intro">
          <h2>{q.title}</h2>
          <p>{q.sub}</p>
          <output className="weigh" aria-live="polite">
            <span className="weigh-label">{q.weight}</span>
            <span className="weigh-value">{fmt(tonnes)}<small>{q.tonnes}</small></span>
            <span className="weigh-sum">{fmt(bags)} {q.bagsWord} × {fmt(50)} kg</span>
          </output>
        </div>
        <form className="quote-form" name="bulk-quote" method="POST" data-netlify="true" netlify-honeypot="company-website" onSubmit={submit}>
          <input type="hidden" name="form-name" value="bulk-quote" />
          <input type="hidden" name="language" value={lang} />
          <p hidden><label>Leave empty<input name="company-website" tabIndex={-1} autoComplete="off" /></label></p>
          <label className="full">{q.crop}
            <select name="crop" value={form.crop} onChange={set('crop')}>
              {CROPS.map((c) => <option key={c.id} value={c.id}>{c[lang]}</option>)}
            </select>
          </label>
          <div className="full">
            <label>{q.bags}
              <input name="bags" type="number" inputMode="numeric" min="1" value={form.bags} onChange={set('bags')} />
            </label>
            <div className="presets">
              {PRESETS.map((n) => (
                <button type="button" key={n} aria-pressed={bags === n} onClick={() => setForm({ ...form, bags: String(n) })}>{fmt(n)}</button>
              ))}
            </div>
          </div>
          <label className="full">{q.city}<input name="city" value={form.city} onChange={set('city')} autoComplete="address-level2" /></label>
          <label>{q.name}<input name="name" value={form.name} onChange={set('name')} autoComplete="name" /></label>
          <label>{q.phone}<input name="phone" type="tel" value={form.phone} onChange={set('phone')} autoComplete="tel" /></label>
          <a className="btn btn-wa full" href={wa(message)} target="_blank" rel="noopener noreferrer"><Chat />{q.sendWa}</a>
          <button type="submit" className="btn btn-outline full" disabled={status === 'sending'}>{status === 'sending' ? q.sending : q.callback}</button>
          <p className={`form-status full ${status}`} role="status">{['ok', 'fail', 'need'].includes(status) ? q[status] : ''}</p>
        </form>
      </div>
    </section>
  )
}
