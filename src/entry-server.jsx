import { renderToString } from 'react-dom/server'
import App, { DICT } from './App.jsx'
import posts from './content/posts.js'
import { LANGS, SLUGS, home, postPath, parseRoute, PHONE_TEL } from './site.js'

export const render = (path) => renderToString(<App route={parseRoute(path)} />)
export { DICT, posts, LANGS, SLUGS, home, postPath, parseRoute, PHONE_TEL }
