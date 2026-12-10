import posts from '../content/posts.js'
import { home, wa } from '../site.js'
import { Chat } from '../components/Icons.jsx'

export default function Post({ lang, t, slug }) {
  const p = posts[slug]
  const body = p[lang]
  return (
    <article className="post">
      <a className="back" href={`${home(lang)}#blog`}>{t.blog.back}</a>
      <h1>{body.title}</h1>
      <p className="lead">{body.summary}</p>
      <img src={p.image} alt="" />
      {body.sections.map(([h, paras]) => (
        <section key={h}><h2>{h}</h2>{paras.map((x) => <p key={x}>{x}</p>)}</section>
      ))}
      {p.source && <p className="source">Source: <a href={p.source.url} target="_blank" rel="noopener noreferrer">{p.source.label}</a></p>}
      <div className="post-cta">
        <p>{t.blog.ask}</p>
        <a className="btn btn-wa" href={wa(body.title)} target="_blank" rel="noopener noreferrer"><Chat />{t.cta.wa}</a>
      </div>
    </article>
  )
}
