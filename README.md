# Tapimai FPC website

React + Vite. Every page is pre-built as HTML in English (`/`), Marathi (`/mr/`) and Hindi (`/hi/`).

## Run on your computer
Needs Node 22.

    npm install
    npm run fetch-images   # optional: full-size grain and field photos from the design mockup
    npm run dev            # http://localhost:5173
    npm run build          # output in dist/

## Deploy on Netlify (free)

**Quick:** sign in at app.netlify.com, then drag the `dist` folder (or tapimai-netlify-drop.zip) onto https://app.netlify.com/drop

**Better (auto-deploys on every push):** push this folder to GitHub, then in Netlify choose
Add new project > Import an existing project. `netlify.toml` already holds the build settings.
This way also adds canonical links, language alternates and the sitemap, which need the site address.

## Turn on the enquiry form
1. Netlify dashboard > your site > Forms > enable form detection.
2. Deploy again (detection happens during a deploy).
3. Add an email notification for the `bulk-quote` form so enquiries reach someone.
4. Send a test enquiry from the live site.

The WhatsApp buttons work without any setup.

## Where to edit
| What | File |
|---|---|
| Phone, WhatsApp number | `src/site.js` |
| Page text | `src/content/en.js`, `mr.js`, `hi.js` |
| Blog articles | `src/content/posts.js` |
| Crops | `src/crops.js` (+ descriptions in content files, image `public/images/crop-<id>.jpg`) |
| Colours and layout | `src/styles.css` |
| Photos and logo | `public/images/` |
