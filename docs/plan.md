# Plan

## Purpose
A business owner should understand within five seconds that PlusAxis is a software company, what it builds and how to reach it. After that the site shows evidence and leads to a quote request.

## Pages, in English and Arabic
| Page | Path | Job |
| --- | --- | --- |
| Home | `/` | Opening scene, about, services, project gallery, common problems, notes to product, connected systems, reasons, technology, questions, articles, contact |
| Services | `/services` | Compare the services and choose by the problem |
| One page per service | `/services/...` | For whom, what is included, what is delivered, steps, technology, related work, questions |
| Work | `/work` | Projects, filtered by service |
| One page per project | `/work/...` | Challenge, solution, screens, features, technology, and a result for real clients |
| Plan your project | `/plan` | Suggests the scope of a first version and fills the quote form. Never shows a price or a duration |
| Blog and articles | `/blog`, `/blog/...` | Answers to questions buyers ask before they start |
| About | `/about` | Company, vision, mission, values, and the full process at `#process` |
| Request a quote | `/contact` | Every contact method that exists, and the form |
| Privacy, terms, 404 | `/privacy`, `/terms` | |

## Rules
- No invented clients, figures, reviews or team members. A missing fact stays off the site.
- A concept project carries the label "Concept project by PlusAxis" on its card and on its page.
- Headings say what the section contains.
- Logo files in `public/brand` are never edited. Red is for action and emphasis, black for selected sections, white for the rest.
- Movement explains something or shows the work. Everything that follows the scroll shares one smoothed clock in `components/Motion.tsx`. It never changes the scroll speed, plays once, and disappears for visitors who prefer less motion.
- A changed address gets a 301 in `public/_redirects`.
