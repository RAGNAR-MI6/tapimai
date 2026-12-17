import { useState } from 'react'
import posts from '../content/posts.js'
import { CROPS } from '../crops.js'
import { PHONE_DISPLAY, PHONE_TEL, MAP_URL, MAP_EMBED, SLUGS, postPath, wa } from '../site.js'
import { Chat, Check, Phone, Pin } from '../components/Icons.jsx'
import Quote from '../components/Quote.jsx'

const FILTERS = ['all', 'wheat', 'pulses', 'oilseeds', 'millets', 'more']
const inFilter = (c, f) =>
  f === 'all' || c.cat === f || (f === 'wheat' && c.id === 'khapli') || (f === 'more' && (c.cat === 'cereal' || c.cat === 'veg'))

function Hero({ t }) {
  return (
    <section className="hero">
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <p className="badge">{t.hero.badge}</p>
          <h1>{t.hero.title}</h1>
          <p className="lead">{t.hero.sub}</p>
          <div className="actions">
            <a className="btn btn-primary" href="#contact">{t.cta.bulk}</a>
            <a className="btn btn-outline" href="#farmers">{t.cta.farmer}</a>
          </div>
        </div>
        <div className="hero-art">
          <img className="arch" src="/images/hero-field.jpg" alt={t.hero.alt} width="438" height="341" fetchPriority="high" />
          <figure className="inset">
            <img src="/images/khapli-closeup.jpg" alt={t.hero.grain} width="444" height="202" />
            <figcaption>{t.hero.tag}</figcaption>
          </figure>
        </div>
      </div>
    </section>
  )
}

function Crops({ lang, t }) {
  const [filter, setFilter] = useState('all')
  const c = t.crops
  const order = [lang, ...['en', 'mr', 'hi'].filter((l) => l !== lang)]
  return (
    <section id="crops" className="section">
      <div className="wrap">
        <div className="section-head">
          <div><h2>{c.title}</h2><p>{c.sub}</p></div>
          <div className="filters" role="group" aria-label={c.title}>
            {FILTERS.map((f) => (
              <button type="button" key={f} aria-pressed={filter === f} onClick={() => setFilter(f)}>{f === 'all' ? c.all : f === 'more' ? c.more : c.cats[f]}</button>
            ))}
          </div>
        </div>
        <ul className="crop-grid">
          {CROPS.map((crop) => (
            <li key={crop.id} className="crop" hidden={!inFilter(crop, filter)}>
              <div className="crop-photo">
                <img src={`/images/crop-${crop.id}.jpg`} alt={crop[lang]} width="290" height="140" loading="lazy" />
                <span className={`tag${crop.cat === 'special' ? ' tag-gold' : ''}`}>{c.cats[crop.cat]}</span>
              </div>
              <div className="crop-body">
                <h3 lang={order[0]}>{crop[order[0]]}</h3>
                <p className="crop-alt"><span lang={order[1]}>{crop[order[1]]}</span> / <span lang={order[2]}>{crop[order[2]]}</span></p>
                <p>{c.items[crop.id]}</p>
                <a className="btn btn-wa btn-sm" href={wa(`${c.enquiry} ${crop[lang]}`)} target="_blank" rel="noopener noreferrer"><Chat />{t.cta.wa}</a>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default function Home({ lang, t }) {
  const k = t.khapli
  const a = t.audience
  return (
    <>
      <Hero t={t} />

      <section className="trust-wrap">
        <ul className="wrap trust">
          {t.trust.map(([title, body]) => <li key={title}><h2>{title}</h2><p>{body}</p></li>)}
        </ul>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="khapli">
            <div className="khapli-copy">
              <h2>{k.title}</h2>
              <p className="latin">{k.latin}</p>
              <p>{k.body}</p>
              <dl className="facts">
                {k.facts.map(([v, label]) => <div key={label}><dt>{label}</dt><dd>{v}</dd></div>)}
              </dl>
              <p className="options"><strong>{k.optionsLabel}:</strong> {k.options.join(', ')}</p>
              <a className="btn btn-gold" href={wa(`${t.crops.enquiry} ${CROPS[0][lang]}`)} target="_blank" rel="noopener noreferrer"><Chat /><span>{t.cta.khapli} <span className="nowrap">({PHONE_DISPLAY})</span></span></a>
              <p className="fineprint">{k.note}</p>
            </div>
            <img src="/images/khapli-closeup.jpg" alt={t.hero.grain} width="444" height="202" loading="lazy" />
          </div>
        </div>
      </section>

      <Crops lang={lang} t={t} />

      <section id="about" className="section sand">
        <div className="wrap">
          <div className="section-head"><div><h2>{t.plant.title}</h2><p>{t.plant.sub}</p></div></div>
          <div className="plant">
            <figure><img src="/images/plant-inside.jpg" alt={t.plant.inside} width="1280" height="960" loading="lazy" /><figcaption>{t.plant.inside}</figcaption></figure>
            <figure><img src="/images/plant-building.jpg" alt={t.plant.outside} width="1280" height="720" loading="lazy" /><figcaption>{t.plant.outside}</figcaption></figure>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <h2 className="center">{a.title}</h2>
          <div className="audience">
            {['buyers', 'farmers'].map((key) => (
              <article key={key} id={key} className={`aud aud-${key}`}>
                <h3>{a[key].title}</h3>
                <ul>{a[key].points.map((p) => <li key={p}><Check />{p}</li>)}</ul>
                {key === 'buyers'
                  ? <a className="btn btn-primary" href="#contact">{a.buyers.cta}</a>
                  : <a className="btn btn-wa" href={wa(a.farmers.msg)} target="_blank" rel="noopener noreferrer"><Chat />{a.farmers.cta}</a>}
              </article>
            ))}
          </div>

          <div className="process">
            <h2>{t.process.title}</h2>
            <ol>
              {t.process.steps.map(([title, body], i) => (
                <li key={title}><span className="step-no" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span><h3>{title}</h3><p>{body}</p></li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <Quote lang={lang} t={t} />

      <section id="location" className="section sand">
        <div className="wrap location">
          <div className="location-copy">
            <h2>{t.location.title}</h2>
            <p>{t.location.sub}</p>
            <address>{t.name}<br />{t.address}</address>
            <div className="actions">
              <a className="btn btn-primary" href={MAP_URL} target="_blank" rel="noopener noreferrer"><Pin />{t.location.directions}</a>
              <a className="btn btn-outline" href={`tel:${PHONE_TEL}`}><Phone />{PHONE_DISPLAY}</a>
            </div>
            <a className="map-link" href={MAP_URL} target="_blank" rel="noopener noreferrer">{t.location.open}</a>
          </div>
          <iframe className="map" title={t.location.mapTitle} src={MAP_EMBED} loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen />
        </div>
      </section>

      <section id="blog" className="section">
        <div className="wrap">
          <h2>{t.blog.title}</h2>
          <ul className="blog-grid">
            {SLUGS.map((slug) => {
              const p = posts[slug]
              return (
                <li key={slug}>
                  <a href={postPath(lang, slug)}>
                    <img src={p.image} alt="" loading="lazy" />
                    <h3>{p[lang].title}</h3>
                    <p>{p[lang].summary}</p>
                    <span className="read">{t.blog.read}</span>
                  </a>
                </li>
              )
            })}
          </ul>
        </div>
      </section>
    </>
  )
}
