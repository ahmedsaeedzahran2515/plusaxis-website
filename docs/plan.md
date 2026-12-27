# Plan

## Idea
Every product has many layers, and PlusAxis holds them on one axis. The home page follows one order, number 2048, through Interface, Logic, Data and Operations. The red axis passes through that order on every layer. Elsewhere the axis is the line that joins stages, steps, form questions and connected systems.

## Pages, in English and Arabic
| Page | Path | Composition |
| --- | --- | --- |
| Home | `/` | Layered product, four services, process rail, one order on two screens, start |
| Services | `/services` | Sentences a client would say, matched to a service, then four full-width strata |
| Web platforms | `/services/web-platforms` | Window running off the page, today and after ledger, index, horizontal axis |
| Mobile apps | `/services/mobile-apps` | Phone beside the headline, paired statements, vertical axis, tiles |
| Systems integration | `/services/systems-integration` | Four systems meeting at one point, vertical axis first, ledger, index |
| Interface design | `/services/interface-design` | Component sheet as the opening, rules first, tiles, horizontal axis |
| How we work | `/how-we-work` | One unbroken axis through four bands, each closed by a decision |
| Demonstrations | `/demonstrations` | Order management, delivery tracking, integration flow |
| About | `/about` | Large statements, a narrowing set of questions, what we will not do |
| Start a project | `/start` | Questions on the axis, the brief as a sheet of paper beside them |
| Privacy, 404 | `/privacy` | One plain page, and a product with a missing layer |

## Tokens
`styles/tokens.css` holds every colour, size, radius, space and duration, plus the Arabic overrides for line height, tracking and heading size.

## Decisions
- **Next.js, exported as static files.** The owner asked for Next.js. A static export gives complete HTML to search engines, works on Cloudflare Pages without an adapter and lets every page carry a strict content security policy.
- **Plain links instead of client-side navigation.** Pages are small and static, so a normal page load is fast, and there is less JavaScript and less to break.
- **The mark is never recoloured.** The first draft placed a recoloured mark on red grounds. It is gone, and the logo appears only in its supplied dark and light versions.
