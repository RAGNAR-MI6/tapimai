import en from './content/en.js'
import mr from './content/mr.js'
import hi from './content/hi.js'
import { Header, Footer, MobileBar } from './components/Chrome.jsx'
import Home from './pages/Home.jsx'
import Post from './pages/Post.jsx'
import { home } from './site.js'

export const DICT = { en, mr, hi }

export default function App({ route }) {
  const { lang, page } = route
  const t = DICT[lang]
  return (
    <>
      <a className="skip" href="#main">{t.nav.skip}</a>
      <Header lang={lang} t={t} route={route} />
      <main id="main">
        {page === 'home' && <Home lang={lang} t={t} />}
        {page === 'post' && <Post lang={lang} t={t} slug={route.slug} />}
        {page === '404' && (
          <div className="post"><h1>{t.notFound.title}</h1><p>{t.notFound.body}</p><a className="btn btn-primary" href={home(lang)}>{t.notFound.back}</a></div>
        )}
      </main>
      <Footer lang={lang} t={t} />
      <MobileBar t={t} />
    </>
  )
}
