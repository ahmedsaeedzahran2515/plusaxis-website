# PlusAxis website

The PlusAxis company website, in English (`/en`) and Arabic (`/ar`). Next.js, TypeScript in strict mode and plain CSS, exported as static files, with two small Cloudflare Pages Functions: the language redirect at `/` and the quote form at `/api/brief`.

## Set up
Needs Node 22.18 or newer.

```sh
npm ci
npm run dev        # http://localhost:3000/en, without the functions
npm run build      # writes out/
npm run preview    # the real build with functions, http://localhost:8788
npm test           # tests run against the build, so build first
npm run check      # type check, build and tests together
```
The first time, run `npx playwright install chromium`. To use an installed Chrome, set `CHROME_PATH`.

## Fill in the company facts
Edit `content/company.ts`. An empty value is left off the site, including from the structured data. Do not fill one with a guess.

- `email`, `phone`, `whatsapp`, `location`, `social`, `founded`: once filled, they appear in the footer, the contact page and the closing call to action. WhatsApp also gets a button in the header and in the bar at the bottom of phones.
- `services`: the services shown. `custom`, `store` and `support` are written in both languages but hidden. Add a key to the list to publish its page, links, form option and sitemap entry. Then run `npm run images`.
- `industries` and `team`: sections that appear when the list has entries.
- `siteUrl`: the final address, unless you set `SITE_URL` when you deploy.

## Add a project
1. Get the client's permission.
2. Put the pictures in `public/work/<name>/`. WebP is best: about 1440 px wide for a desktop screen and 780 px for a phone.
3. Add one file, `content/projects/<name>.json`. Its name becomes the address, `/work/<name>`. Copy a concept file and change it like this:

```jsonc
{
  "kind": "client",            // "product" for our own live products, "concept" for designs only
  "allowed": true,             // the client agreed; the build stops without it
  "client": "Client name",     // optional
  "url": "https://...",        // optional
  "result": { "en": "...", "ar": "..." },  // optional, only a result you can prove
  "order": 1,
  "tint": "#E3E8F2",           // background behind the screens
  "services": ["web"],
  "tech": ["Next.js"],
  "title": { "en": "...", "ar": "..." },
  "industry": { "en": "...", "ar": "..." },
  "summary": { "en": "...", "ar": "..." },
  "challenge": { "en": ["..."], "ar": ["..."] },
  "solution": { "en": ["..."], "ar": ["..."] },
  "features": { "en": ["..."], "ar": ["..."] },
  "images": [{ "src": "/work/<name>/home.webp", "type": "screen", "alt": { "en": "...", "ar": "..." } }]
}
```
JSON has no comments, so leave them out. `src` can also be `{ "en": "...", "ar": "..." }` when each language has its own picture. `type` is `screen` or `phone`.

4. Run `npm run images`. It makes the small copies for phones and the share image.

Client projects come first, then our products, then concepts. A product needs `url`, and may have `visit` (words for the button), `also` (a second link) and `note` (what a visitor should know first). To retire a concept, delete its file. `npm run concepts` redraws the concept screens from `scripts/concepts`.

Two more pictures are found by name in the same folder, and both are optional: `cover-en.webp` and `cover-ar.webp` (or one `cover.webp`, 1600 × 1000) for the gallery and the top of the page, and `wire-en.webp` and `wire-ar.webp` (same size as the first screen) for the wireframe comparison.

## Add an article
Add two files with the same name to `content/articles`: `<name>.en.md` and `<name>.ar.md`. Start from an existing pair. The top block needs `title`, `seo`, `description`, `date`, `image` and `service`. The text supports `##` and `###` headings, paragraphs, `- ` lists, `**bold**` and `[links](/en/contact)`. Then run `npm run images`.

## Edit content
- English is in `content/en.ts` and `content/services.en.ts`, Arabic in `content/ar.ts` and `content/services.ar.ts`. Both must match `content/types.ts`, so a missing translation stops the build.
- After changing a page headline, run `npm run images` to redraw the share images.
- Colours, sizes and spaces are in `styles/tokens.css`.

## Movement
`components/Motion.tsx` holds all scroll movement. Add `data-reveal` to an element to make it appear once, or `data-p="view"` to give it `--p`, its progress from 0 to 1, for use in the styles. The page always scrolls at its natural speed. Visitors who prefer less motion, or have no JavaScript, get the full page without it.

## 3D pictures
The pictures in `public/renders`, `public/hero` and the project covers were made with Blender from `scripts/scenes/scenes.py`. To redraw one:

```sh
pip install bpy                                    # Python 3.13
python scripts/scenes/scenes.py property en out    # a project, a service, or a sequence: wide, tall
node scripts/scenes/pack.mjs out
```

## Links that fill the quote form
`/en/contact?type=mobile` selects a service and `/en/contact?like=store-concept` starts from a project. Service and project pages use them already.

## Add a language
1. Add its code to `Locale` in `content/types.ts`.
2. Copy `content/en.ts`, translate it, and list it in `content/index.ts`.
3. Add its fonts to `components/FontPreload.tsx` and `styles/base.css`.
4. Add the code to `supported` in `functions/index.ts`, to `ogLocale` in `lib/seo.ts` and to the contact page pattern in `scripts/postbuild.mjs`.
5. The header switches between two languages. With three, turn that link into a list in `components/Shell.tsx`.
6. Run `npm run images` and `npm run check`.

## Search engines
Each page has its own title, description, canonical link, `hreflang` set, share image and structured data. `sitemap.xml` and `robots.txt` are generated.

**Until `SITE_URL` or `siteUrl` is set, every page is marked `noindex`.** This keeps previews and builds with no address out of search results.

If you change an address, add a line to `public/_redirects` with `301`.

After launch:
1. Open the live site, view the source and check that `robots` says `index, follow`.
2. Add the domain to Google Search Console, press Verify (the tag is already on every page, from `lib/seo.ts`) and submit `/sitemap.xml`.
3. Import the site from Search Console into Bing Webmaster Tools.
4. If clients can visit an office, or you visit them, create a Google Business Profile with the same name and phone as the site.
5. Test one service page and one article in Google's Rich Results Test.
6. After four weeks, read the queries in Search Console and write the next articles from them.

## Deploy to Cloudflare Pages
1. In Cloudflare, open Workers & Pages, create a Pages project and connect this repository.
2. Build command `npm run build`, output directory `out`. Add the variable `NODE_VERSION` = `24`.
3. For **Production only**, add `SITE_URL` with the final address, for example `https://www.example.com`. Leave it empty for Preview.
4. Deploy, then add the domain under Custom domains.

The site should be hosted on Cloudflare Pages. Another static host would show the pages but not run the language redirect or the form.

## Switch on the form
Until all of this exists, the form only offers to copy the summary, and says that nothing is sent. If `email` or `whatsapp` is filled in, it also offers to send the summary through them.

1. Create a Resend account, verify the sending domain and make an API key.
2. Create a KV namespace and bind it to the Pages project as `BRIEF_LIMIT`. It limits each connection to five briefs an hour.
3. Add the variables below to the Pages project. Store the keys as encrypted secrets.

| Name | Purpose |
| --- | --- |
| `RESEND_API_KEY` | Sends the email |
| `BRIEF_TO` | The inbox that receives briefs |
| `BRIEF_FROM` | A sender on the verified domain |
| `RATE_SALT` | Any long random text. It scrambles IP addresses before they are counted |
| `TURNSTILE_SITE_KEY`, `TURNSTILE_SECRET_KEY` | Optional bot check, active when both exist |

For local tests, copy `.env.example` to `.dev.vars` and fill it in. Neither `.env` nor `.dev.vars` files are committed.

## Known limits
- The brief asked for less than 100 KB of compressed JavaScript on the home page. It is about 115 KB with Brotli. Next.js and React account for about 113 KB of that, so the target cannot be met with this framework. `npm run size` prints the current numbers.
- Real delivery through Resend and Turnstile has been tested only with simulated replies.

## Security
`scripts/postbuild.mjs` gives each page a content security policy listing the hash of every inline script, and writes the other security headers to `out/_headers`. There are no trackers. One cookie, `lang`, is set only when a visitor uses the language switch.

Fonts are open source under the SIL Open Font License. The licences are in `public/fonts/licenses`.
