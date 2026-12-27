# PlusAxis website

The PlusAxis company website, in English (`/en`) and Arabic (`/ar`). Next.js, TypeScript in strict mode and plain CSS, exported as static files, with two small Cloudflare Pages Functions: the language redirect at `/` and the project brief at `/api/brief`.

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
Edit `content/company.ts`: email, phone, WhatsApp, location, social links and `siteUrl`. An empty value is left off the site, including from the structured data. Do not fill one with a guess.

## Edit content
- English is in `content/en.ts`, Arabic in `content/ar.ts`. Both must match `content/types.ts`, so a missing translation stops the build.
- After changing a page headline, run `npm run images` to redraw the share images.
- Colours, sizes and spaces are in `styles/tokens.css`.

## Add a language
1. Add its code to `Locale` in `content/types.ts`.
2. Copy `content/en.ts`, translate it, and list it in `content/index.ts`.
3. Add its fonts to `components/FontPreload.tsx` and `styles/base.css`.
4. Add the code to `supported` in `functions/index.ts`, to `ogLocale` in `lib/seo.ts` and to the start page pattern in `scripts/postbuild.mjs`.
5. The header switches between two languages. With three, turn that link into a list in `components/Shell.tsx`.
6. Run `npm run images` and `npm run check`.

## Search engines
Each page has its own title, description, canonical link, `hreflang` set, share image and structured data. `sitemap.xml` and `robots.txt` are generated.

**Until `SITE_URL` or `siteUrl` is set, every page is marked `noindex`.** This keeps previews and builds with no address out of search results. After launch, add the site to Google Search Console and Bing Webmaster Tools and submit `/sitemap.xml`.

## Deploy to Cloudflare Pages
1. In Cloudflare, open Workers & Pages, create a Pages project and connect this repository.
2. Build command `npm run build`, output directory `out`. Add the variable `NODE_VERSION` = `24`.
3. For **Production only**, add `SITE_URL` with the final address, for example `https://www.example.com`. Leave it empty for Preview.
4. Deploy, then add the domain under Custom domains.

The site should be hosted on Cloudflare Pages. Another static host would show the pages but not run the language redirect or the form.

## Switch on the form
Until all of this exists, the form only offers to copy the brief, and says that nothing is sent.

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
