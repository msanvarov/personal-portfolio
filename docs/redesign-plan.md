# Redesign plan: editorial "Vespra-style" remake

Status: **implemented in one PR** (you asked for all phases together). See section 0 for how the build differs from the phased plan below.

Reference: the Vespra template, home 5 (faton.works/html/vespra/Template/home-5.html).
Baseline: `master` at 501f87d, which already includes #358 (Built in public refocused on
AI/LLM work; social icons trimmed to GitHub and LinkedIn).

Goal: change how the site looks and moves, not what it says. Every page, post, case study,
bio and credentials line, contact detail, open-source project and link that exists today
stays, and every URL stays the same.

---


## 0. As built

You asked for every phase in one PR and supplied the template source, so the
build took a more direct route than the phases in section 11:

- **Template code, ported under your licence.** `src/styles/vespra.css` is the
  template's `vespra.css` (sections used by home 5 and the inner pages), with
  theme-aware tokens and unused rules pruned (111 KB → 60 KB). `src/lib/vespra.ts`
  ports the behaviours from `vespra.js` (header hide/shrink, custom cursor,
  inertia smooth scroll, reveal, count-ups, scroll text fill, stacking cards,
  spotlight, button fill). React components in `src/components/vespra/` render the
  markup the template's JS would have produced (split words, letters, roll labels,
  rotating words, marquees), so the CSS applies unchanged.
- **No demo content.** Every word and image is Sal's. Testimonials, prices and
  skill percentages are left out; rings show years of use.
- **Smooth scroll uses the template's own wheel inertia**, not Lenis, so there is
  no new dependency.
- **Light mode** swaps ink and paper, so cream surfaces (footer, open accordion
  row, paper cards) become ink. The accent is lavender in both themes.
- **Removed:** the bento components, framer-motion, lucide-react, redux (+persist),
  class-variance-authority, tw-animate-css, @tailwindcss/typography and the unused
  shadcn primitives.
- **Unchanged:** routes, `<Seo>` literals, prerendered HTML, RSS, sitemap,
  llms.txt and llms-full.txt (byte-identical to master), Formspree, Disqus,
  Calendly, analytics.

## 1. Licensing

Vespra is a commercial HTML template. **You confirmed you hold a licence for it.** That
lets us follow the template closely, using its measured spacing, type scale and motion
timings as the spec. We still build everything in this repo's own React and Tailwind
components and do not drop in the template's HTML, CSS or JS: a second, parallel styling
system would be hard to maintain and would fight Tailwind and the shadcn tokens.

Two limits still apply:
- **Demo content stays out.** The template's sample name, photos, project images,
  testimonials and copy are placeholders. Every word and image on the site stays Sal's own.
- **Check the licence terms before shipping template files.** If we ever want to reuse
  one of the template's own assets (an SVG, an icon), first confirm the licence tier covers
  a public personal site. The plan as written does not need any.

The design language we adopt: very large, heavy grotesk headings with a serif-italic accent
word; small monospace labels; a warm near-black canvas with cream type and a single accent
colour (lavender, see section 4); hairline-separated rows; sticky stacked cards; an inverted
contact panel at the end of the page. Fonts, palette and type metrics match the template
exactly (your call: "copy it down to the font"); the one deliberate difference is the
lavender accent.

---

## 2. The reference, read concretely

Measured at a 1728 px wide viewport with computed styles and screenshots. The page has no
theme toggle: it is dark only, with one inverted cream block at the end.

**Canvas and colour**
- Background: warm near-black (about `#0C0B09`); raised surfaces one step lighter (`#15130F`).
- Text: cream (`#EFE8DA`); secondary text in warm greys (`#C9C2B4`, `#8B8578`, `#6B665C`).
- Accent: a hot red-orange (`#FF4A1C`) used for the italic accent word, dates, prices,
  icon buttons and one full-bleed ribbon. A lime (`#D7FF3A`) is used sparingly for small
  status pills and a ring. One card in the work stack uses a muted navy.
- Hairlines: cream at roughly 10–12 % opacity separate rows.

**Type**
- Display: Inter Display, weight 900, very tight tracking, line height under 1.
  - H1 (hero name): 236 px, tracking −17.7 px (−0.075 em), line height 0.78.
  - H2 (section titles): 150 px, tracking −0.07 em, line height 0.82.
  - H3 (project titles): 80 px, tracking −0.065 em.
- The accent word of each heading switches to a serif italic (Lora in the template) in the
  accent colour: "Aria *Vance.*", "Experi*ence*", "Selected *work*", "Kind *words*".
- Labels: JetBrains Mono, 11 px, uppercase, tracking 0.06 em, used for nav, section
  indices ("(02) — 2014 → now"), metadata and small captions.
- Body: 16/24, cream at reduced contrast for long paragraphs.

**Layout and spacing**
- Full-width layout with a 40 px side gutter and no centred max-width container.
- Sections are about one viewport tall with roughly 200 px top padding.
- Each section header is a giant title on the left and a small mono caption on the right,
  aligned to the title's baseline.

**Sections, top to bottom**
1. **Header**: name with a small glyph on the left; a two-line mono meta block in the
   centre (role, location, availability, live local time); mono links on the right; a
   round MENU button. Transparent over the page.
2. **Hero**: availability pill and breadcrumb in mono; the giant name; an intro paragraph
   with a serif-italic phrase; a typed "I build …" line; two pill buttons (filled cream,
   outlined); a portrait in an arch-topped frame with floating badges ("12 years",
   "140+ projects") and a rotating circular text badge; a right-hand key/value table
   (Based in, Currently, Experience, Speaks, Clients) with hairlines between rows.
3. **Ribbon**: a full-bleed, slightly rotated orange band with a scrolling marquee of
   skills, mixing heavy sans and serif-italic words.
4. **About ("the short version")**: one large paragraph (about 56 px) that fills from dim
   to full cream word by word as you scroll, then a signature line.
5. **Experience**: an accordion of roles. Each row has dates in accent, a title, and the
   company in serif italic. The open row turns into a cream card with a description and a
   small list of projects.
6. **Skills & tools**: four cards, each with a ring percentage and a mono sub-caption.
7. **Selected work**: sticky cards that stack as you scroll. Each card is half image,
   half text: mono index and category, a two-part title (sans plus serif italic), a
   description, Role and Result columns, and a "View case study" pill. Cards alternate
   between dark, cream, orange and navy.
8. **Ways to work together**: numbered rows with a service name (sans plus serif italic),
   a one-line description, and a price in accent.
9. **Kind words**: two rows of testimonial cards scrolling horizontally in opposite
   directions.
10. **Education / Recognition**: two columns of rows (title, mono sub-line, year in accent).
11. **Contact and footer**: a cream panel with rounded top corners; a giant "Got an
    *idea?* Let's talk." heading; a large underlined email with a copy button and a vCard
    pill; four columns of mono-headed links; a giant cropped wordmark at the bottom.

**Motion and chrome**
- A preloader with a large counter and a crescent spinner, plus a custom circle cursor and
  smooth scrolling (classes `has-cursor`, `has-smooth` on `<html>`).
- The menu opens as a full-screen overlay with huge numbered links on the left and
  secondary links and an email on the right.
- Scroll-linked effects: the word-by-word text fill, the sticky card stack, and the
  marquees. A back-to-top button sits in the bottom-right corner.
- The template does have `prefers-reduced-motion` rules. Breakpoints are 1180, 900 and
  560 px.

---

## 3. The current site, inventoried

**Routes** (TanStack Router file routes in `src/routes/`; these stay exactly as they are)

| URL | Route file | Page component |
|---|---|---|
| `/` | `routes/index.tsx` | `LandingPage` → `LandingBento` + `OpenSourceSection` |
| `/bio` | `routes/bio.tsx` | `BioPage` |
| `/credentials` | `routes/credentials.tsx` | `CredentialsPage` (not in the nav; linked from tiles) |
| `/portfolio` | `routes/portfolio/index.tsx` | `PortfolioListPage` |
| `/portfolio/$entry` | `routes/portfolio/$entry.tsx` | `PortfolioEntryPage` (MDX) |
| `/blog` (`?q=`) | `routes/blog/index.tsx` | `PostsListPage` (search, category tabs) |
| `/blog/$post` | `routes/blog/$post.tsx` | `PostPage` (MDX, Disqus, related posts) |
| `/contact` | `routes/contact.tsx` | `ContactPage` (Formspree form) |

**Content sources**
- `src/i18n/landing.json`: hero (name, caption, description, location, headshot),
  quick facts (10+ years, 60+ consultations, 12+ production apps), contact heading,
  profiles.
- `src/i18n/bio.json`: bio paragraph, 6 experience rows, 3 education rows, profiles,
  contact and credentials headings.
- `src/i18n/credentials.json`: "Who is Sal?" (3 paragraphs), 13 experience rows with
  descriptions, education, 5 capabilities (with years), 5 expertise rows, nav block
  (name, email, profiles).
- `src/i18n/contact.json`: emails, Calendly, location, profiles, form copy.
- `src/i18n/opensource.json` (after #358): the five-paper "LLM papers, recreated" deck,
  Reference Packer (featured), and Ticket Risk TO.
- `content/case-studies/*.mdx`: 7 case studies. Their bodies are raw legacy markup
  (`container`, `shadow-box`, `project-details-info`, …) styled by
  `src/styles/case-study.css`, and they use the `<PortfolioHeader media>` MDX component.
- `content/posts/*.mdx`: 15 posts (ML 5, Web Dev 5, Security 4, Gen AI 1), with
  frontmatter `title, uid, thumbnail, category, tag, description, created, modified`.
- `src/utils/studio.ts`: DBS Labs, the studio (Header, Footer and landing tile link to it).

**Components**
- Chrome: `layout/Header` (the floating pill merged recently, with Sheet mobile menu,
  theme toggle and Calendly CTA), `layout/Footer`, `layout/Layout` (centred
  `max-w-6xl`, lavender glow, page-enter spring), `layout/menu.ts`.
- Landing: `landing/LandingBento.tsx` (Profile, Stats, Stack, Works marquee, Studio,
  Open source, Experience, Writing and Contact tiles) and
  `landing/OpenSourceSection.tsx` (featured cards, card stack and horizontal scroller).
- Shared: `bento/BentoCard` (+ `TileHeader`, `ArrowChip`), `SectionHeading`,
  `pages/Timeline`, `pages/ProfileContactCredentialsRow`, `portfolio/*` (Header, Footer,
  CategoryChip), `blog/*` (PostCards, BlogSearch), `BlogNavbar`, `Preloader`,
  `ThemeConfigurator`, `DocumentHead`, `FormattedDate`.
- Motion: `motion/Reveal` (Reveal, StaggerList, StaggerItem, EASE), `motion/CountUp`,
  `motion/springs`. framer-motion 11 is the only animation library.
- UI primitives (shadcn): alert, badge, button, card, input, separator, sheet, textarea,
  tooltip. `radix-ui` is installed, so Accordion and Dialog are available without a new
  dependency.
- Styles: `styles/globals.css` (Tailwind v4 `@theme`, shadcn tokens, light and dark
  palettes, `.bento`, `.chip`, `.btn-brand`, beam and shine effects, reduced-motion,
  reduced-transparency and high-contrast blocks), `styles/case-study.css`.
- Theme: `ThemeProvider` (light/dark, dark by default, stored in localStorage) plus the
  inline no-flash script in `index.html`.

**SEO and build pipeline (must not regress)**
- `scripts/prerender.ts` writes `dist/<route>/index.html` for every route with its own
  semantic HTML, head tags and JSON-LD, plus `llms-full.txt` and `rss.xml`. It does not
  render the React components, so the redesign cannot break its markup, **but** it reads
  each page's `title="…"` and `description="…"` straight out of the `<Seo` block in
  `src/pages/*.tsx` with a regex. Those must stay string literals on the `<Seo>` element.
- `scripts/build-sitemap.ts`: static route list plus content slugs.
- `index.html`: `.js #root > .prerender { display: none }`, the theme script, the static
  Person/WebSite JSON-LD, the Google Fonts and iconoir links, and `theme-color`.
- `public/llms.txt`: hand-written; its content does not change.
- `PortfolioHeader` must keep its name and `media` prop: case-study MDX uses it and
  `prerender.ts` shims it.

---

## 4. Design system for the remake

### Tokens

All new values go into `globals.css`. The shadcn token names (`--background`,
`--foreground`, `--card`, `--muted-foreground`, `--border`, `--ring`, `--primary`, …) stay
and are remapped, so shadcn primitives and any not-yet-migrated page re-skin automatically.

| Token | Dark (default) | Light | Use |
|---|---|---|---|
| `--background` (ink) | `#0C0B09` | `#EFE8DA` | canvas |
| `--card` (ink-2) | `#15130F` | `#F6F1E6` | raised surfaces, cards |
| `--foreground` (cream) | `#EFE8DA` | `#0C0B09` | primary text, display |
| `--text-2` | `#C9C2B4` | `#4A463E` | body paragraphs |
| `--muted-foreground` | `#8B8578` | `#615C52` | mono labels, meta |
| `--border` (hairline) | cream at 12 % | ink at 12 % | row separators |
| `--brand` (accent, lavender) | `#A196EC` (unchanged) | `#6D4FD8` (unchanged) | display accent word, dates, icon buttons, ribbon, focus ring |
| `--brand-foreground` | `#0B0618` | `#FFFFFF` | text on lavender (ribbon, filled icon wells) |
| status dot | the existing emerald (`emerald-400`) | same | "Based in Toronto" pulse only |
| `--inverse-bg` / `--inverse-fg` | cream / ink | ink / cream | contact panel, open accordion row, alternate stack cards |
| `--radius-card` | `1.25rem` | same | cards, panel |
| `--gutter` | `clamp(1.25rem, 3vw, 2.5rem)` | same | page side padding |
| `--section-y` | `clamp(5rem, 11vw, 12rem)` | same | section top padding |

**Accent: lavender (your choice).** The accent stays the site's existing `--brand`
lavender, so the token name and the DBS Labs tie are unchanged. The reference's red-orange
and lime are not used. Stack cards alternate between ink, cream and a deep lavender
surface (`#1B1630` dark, `#E3DEF6` light) where the template uses orange and navy.

The dark values are the template's own (`#0C0B09`, `#15130F`, `#EFE8DA`, `#C9C2B4`,
`#8B8578`); light mode uses the template's inverted cream panel. One adjustment for
accessibility: light `--muted-foreground` is `#615C52` rather than the template's
`#6B665C`, which drops below 4.5:1 on the cream secondary surface.

Contrast (checked in phase 1): every text/surface pair passes AA in both themes. Lavender
is 7.6:1 on dark ink and 4.6:1 on cream.

Warm vs cool neutrals (phase 1): compared side by side in the browser; the warm palette
reads cleanly with lavender in both themes, and the cool one is close to the old site, so
warm it is.

The other lavender extras (`--violet-hue`, `--orchid`, `--indigo-hue`, `--glow`,
`--gradient-text`) are retired once nothing uses them (phase 9).

### Type

The same Google Fonts request as the template: `Inter:opsz,wght@14..32,100..900`,
`JetBrains Mono:wght@400;700`, `Lora:ital,wght@0,400..700;1,400..700`.
- **Display and body**: `'Inter Display', 'Inter', system-ui, …`, the template's stack.
  Inter's `opsz` axis gives the display cut at large sizes.
- **Accent serif italic**: Lora italic 400, tracking −0.03em (replaces Instrument Serif,
  which nothing else used).
- **Mono**: JetBrains Mono 400/700.

| Utility | Size | Weight | Tracking | Line height |
|---|---|---|---|---|
| `text-display-1` (page H1) | `clamp(3.5rem, 13.66vw, 14.75rem)` | 900 | −0.075em | 0.78 |
| `text-display-2` (section H2) | `clamp(3rem, 8.68vw, 9.375rem)` | 900 | −0.07em | 0.82 |
| `text-display-3` (card H3) | `clamp(2rem, 4.63vw, 5rem)` | 900 | −0.065em | 0.88 |
| `text-lede` (manifesto) | `clamp(1.75rem, 3.24vw, 3.5rem)` | 600 | −0.035em | 1.05 |
| `text-label` (mono) | `0.6875rem` | 400 | 0.06em, uppercase | 1.6 |
| body | `1rem` | 400 | −0.003em | 1.6 |

These are Tailwind v4 `@utility` blocks. Headings become `font-weight: 900` only through
these utilities; the base `h1–h6` rule stays moderate, so MDX post headings stay readable.

### New primitives (small, kept in `src/components/editorial/`)

1. `SectionLabel`: mono "(01) — About" index and caption.
2. `DisplayHeading`: `<h1|h2|h3>` that renders `{lead}` in sans and `{accent}` in serif
   italic accent, e.g. `<DisplayHeading as="h2" lead="Selected" accent="work" />`. It is
   real text, so there is no aria trickery.
3. `SectionHeader`: DisplayHeading on the left plus a right-aligned mono caption, baseline
   aligned; stacks on mobile.
4. `Rows` / `AccordionRows`: hairline-separated rows; the accordion variant uses Radix
   Accordion (keyboard and ARIA handled), and the open row flips to the inverse surface.
5. `StackCards`: sticky stacked cards using CSS `position: sticky` with an incremental
   `top`, plus a small framer-motion `useScroll` scale-down for cards underneath.
6. `Ribbon`: full-bleed, slightly rotated marquee band that reuses the existing
   `animate-marquee` keyframes.
7. `ScrollFillText`: word-by-word dim-to-full fill driven by `useScroll` on the element.
8. `ContactPanel`: the cream end-of-page panel (CTA heading, email with copy button,
   Calendly pill, link columns, wordmark).
9. `PillButton`: filled and outline variants with a round accent icon well. It replaces
   `.btn-brand` and `.btn-quiet`, as a cva variant added to the existing `ui/button.tsx`
   rather than a new file.

Reused as-is or restyled only: `motion/Reveal`, `CountUp`, `springs`, `ThemeProvider`,
`DocumentHead`, `FormattedDate`, `utils/content`, `utils/seo`, `utils/tracking`, the
store, `BlogSearch` logic, `PostCards` data logic, and shadcn `input`, `textarea`, `alert`,
`tooltip` and `sheet` (the menu becomes a full-screen Dialog, sheet stays for anything else).

To be deleted by the end: `bento/BentoCard` (+ `TileHeader`, `ArrowChip`),
`landing/LandingBento`, `landing/OpenSourceSection`, `SectionHeading`, `pages/Timeline`,
and the `.bento`, `.chip`, `.btn-brand`, `.btn-quiet`, beam, shine, `.text-gradient*` and
`.ring-spin` CSS.

---

## 5. Content mapping: every block gets a home

Rule: no invented content. Template sections with no matching content (testimonials,
service prices, ring percentages, "Speaks" languages) are dropped rather than filled with
made-up copy.

### Global chrome (all pages)

| Current | New |
|---|---|
| Header logo (`/assets/logo/logo.png`) | Header left: logo glyph plus "SAL ANVAROV" in mono |
| Header nav (Landing, Bio, Portfolio, Blog, Contact, Studio ↗) | Header right: mono links (md and up); full-screen menu with huge numbered links 01–06 (Home, Bio, Portfolio, Blog, Credentials, Contact) plus Studio ↗ |
| Calendly "Chat with Sal" CTA | Header meta block "Book a chat →" (lg and up) and a menu-overlay button |
| Theme toggle | Kept, as a small mono "DARK / LIGHT" switch in the header and menu (see open question 3) |
| `bio.caption` + location | Header centre meta: "Designer & full stack developer / Toronto · <live local time>" (lg and up) |
| Footer (logo, nav, DBS Labs link, "Made with 💙 and ☕") | `ContactPanel` on every page except `/contact`: the heading from `landing.contact.heading` ("Let's collaborate *together.*"), large email `hey@dbs-labs.ai` with copy button, Calendly pill, link columns (Elsewhere: GitHub, LinkedIn · Pages: nav · Writing: Blog, RSS, llms.txt · Studio: DBS Labs ↗), the "Made with" line, giant "SAL" wordmark. `/contact` gets the slim link columns only. |

### Landing `/`

| Order | New section | Source |
|---|---|---|
| 1 | **Hero**: status pill "Based in Toronto"; H1 `Sal` + serif *Anvarov.*; intro = `landing.bio.description`; typed line = `bio.caption`; buttons "Email me" (mailto) and "Read bio" (/bio); portrait in an arch frame = `/assets/3d-headshot.png` on an accent backdrop; floating badges = quick facts "10+ years" and "12+ apps"; key/value table: Based in (Toronto, live time), Currently (present roles from credentials: Partner · TANNED TO, Senior SWE · Loblaw Digital, Co-founder · Cleanlist AI, AI Presenter · AI Meetup), Experience (10+ years), Consultations (60+), Studio (DBS Labs ↗) | `landing.json`, `credentials.experience`, `studio.ts` |
| 2 | **Ribbon** marquee: capability names (Figma, React, …, FastAPI) alternating with serif-italic words ("design systems", "LLM papers") | `credentials.capabilities` + the existing `STACK` list |
| 3 | **(01) About**: `ScrollFillText` of `credentials.bio.description[0]` plus `landing.bio.descriptionExtended`; signature line "Sal Anvarov · Designer & Full Stack Developer" linking to /bio | `credentials.json`, `landing.json` |
| 4 | **(02) Experience**: `AccordionRows`, first 6 roles from `credentials.experience` (date in accent, title, company in serif italic, description in the open row); "Full résumé →" /credentials | `credentials.json` |
| 5 | **(03) Built in public** (AI and open source): `SectionHeader` with `opensource.heading`/`caption`/`description`; `StackCards` in #358 order: (a) **LLM papers, recreated**, one card listing the 5 repos (name, paper, org, arXiv, demo and post links); (b) **Reference Packer** (media, description, tags, Live, Repo, post); (c) **Ticket Risk TO** (same fields). GitHub profile link in the caption | `opensource.json` |
| 6 | **(04) Selected work**: hover-preview rows for all 7 case studies (index, title, category in mono, thumbnail revealed on hover on desktop, inline on mobile); "All work →" /portfolio | `content/case-studies` via `utils/content` |
| 7 | **(05) Skills & tools**: 5 capability cards showing years as the big number (CountUp), name, and description in mono; no fake percentages | `credentials.capabilities` |
| 8 | **(06) Writing**: latest 4 posts as rows (date in mono, title, category); "All posts →" /blog | `content/posts` |
| 9 | **(07) Studio**: one "work together" row block: "Consulting and product engineering now run through *DBS Labs*." → dbs-labs.ai ↗ | `studio.ts`, existing StudioTile copy |
| 10 | **Education** column + **Facts** column (10+ years, 60+ consultations, 12+ production apps) in the Education/Recognition two-column pattern | `bio.education`, `landing.facts` |
| 11 | `ContactPanel` (global) | — |

`landing.profiles` (GitHub, LinkedIn) appear in the ContactPanel "Elsewhere" column and in
the menu overlay.

### Bio `/bio`

- Hero: `SectionLabel` "Bio"; H1 `Sal` *Anvarov.*; portrait `bio.media`
  (`3d-headshot-lg.png`) in the arch frame.
- `ScrollFillText` of `bio.details.description`.
- (01) Experience: `AccordionRows` of `bio.experience` (6 rows, no descriptions, so the
  rows don't expand); "Full résumé →" /credentials.
- (02) Education: rows of `bio.education`.
- Profiles and the contact or credentials links (today's
  `ProfileContactCredentialsRow`) become a three-up row of large links: Profiles
  (GitHub, LinkedIn), "Let's *collaborate.*" → /contact, "Qualifications · A little on
  Sal" → /credentials with `signature.png`.

### Credentials `/credentials`

- Hero: H1 *Credentials* with the navbar block (name, email, profiles, "Contact" button)
  as the hero key/value table.
- (01) "Who is Sal?": 3 paragraphs, the first as `ScrollFillText`, the rest as body.
- (02) Experience: `AccordionRows`, all 13 rows with descriptions.
- (03) Capabilities: same cards as landing section 7.
- (04) Expertise with technologies: numbered rows (name in sans plus serif, description).
- (05) Education: rows.

### Portfolio list `/portfolio`

- H1 `Selected` *work*, with a mono caption "(07) case studies".
- Category filter as mono pills (CategoryChip restyled); same filter logic.
- Grid: 2 columns on lg and up, 1 below; each card shows the cover or thumbnail (keeps the
  existing `cover` vs `object-contain` rule), mono index and category, and the title split
  into sans and serif-italic via `studyName`.

### Case study `/portfolio/$entry`

- `PortfolioHeader` (same name and props) becomes: breadcrumb mono, H1 from the
  frontmatter title, category label, full-bleed rounded hero image.
- The MDX body is untouched. `case-study.css` is rewritten against the new tokens so the
  legacy classes (`shadow-box`, `project-details-info`, `left-details`, `right-details`,
  `project-details-*-img`) render as editorial blocks: hairline rows, mono `h4` labels,
  rounded media.
- `PortfolioFooter` (prev/next) becomes two large rows: "← Previous *study*" and
  "Next *study* →".

### Blog list `/blog`

- H1 *Blog* (the name stays; no rename to "Journal").
- `BlogSearch` (keeps the `?q=` search param) and category tabs as mono pills.
- The featured post becomes a large card (thumbnail, category, title, description).
- The rest are hairline rows: date in mono, title, category and tag in mono, and a
  thumbnail on hover on desktop and inline on mobile.

### Post `/blog/$post`

- `BlogNavbar` becomes a slim mono breadcrumb bar (Blog / Category) with a back link.
- Header: category and date in mono, H1 at `text-display-3` (posts have long titles, so
  the smaller display size), description as the lede, thumbnail.
- Body: `prose` restyled: measure about 68ch, cream body text, mono code with an ink-2
  background, accent links, serif-italic blockquotes. Tags as mono pills.
- Prev/next and related posts become rows; the Disqus embed stays below.

### Contact `/contact`

- H1 from `contact.form.heading` ("Let's *chat.*").
- Left: Formspree form with underline-style fields (Input and Textarea restyled), and a
  PillButton labelled "Dispatch Message"; the success alert copy stays as it is.
- Right: key/value rows for Mail (both addresses), Contact (Calendly), and Location
  (Toronto, Canada), plus External profiles.

---

## 6. Responsive behaviour

- Breakpoints: Tailwind defaults (sm 640, md 768, lg 1024, xl 1280). The display sizes
  are fluid `clamp()`s, so they don't need per-breakpoint overrides.
- Header: meta block lg and up; inline links md and up; MENU button always.
- Hero: name, then intro and buttons, then portrait, then key/value table on mobile; three
  columns from lg up.
- `StackCards`: sticky stacking md and up; below md, a plain vertical list of cards with
  the image on top (sticky on small screens fights the address bar and hides content).
- Accordion rows: date above the title below md.
- Every grid uses `grid-cols-1` / `minmax(0,1fr)` columns, as in the recent overflow fix,
  and long display words get `overflow-wrap: anywhere` as a guard. Check at 320 px.
- The giant footer wordmark is clipped with `overflow: clip` so it never adds horizontal
  scroll.
- Touch: no hover-only content. Hover thumbnails show inline on `(hover: none)`.

## 7. Dark and light

Dark stays the default and matches the reference. Light mode keeps working by swapping the
same token set to cream canvas and ink text, with the inverse surfaces (contact panel,
open accordion row) flipping to ink. `index.html` keeps the no-flash script; `theme-color`
becomes `#0C0B09`. (No `prefers-color-scheme` variant: the site defaults to dark whatever
the OS setting, so a light variant would colour the browser bar wrong.)

## 8. Accessibility

- One `h1` per page. DisplayHeading renders real text, so screen readers read "Selected
  work".
- Add a "Skip to content" link before the header.
- The menu overlay uses Radix Dialog: focus trap, Esc to close, focus returns to the MENU
  button, `aria-label`.
- Accordions use Radix Accordion (`aria-expanded`, arrow keys).
- Marquees: the duplicate track is `aria-hidden`; they pause on hover and focus-within;
  the ribbon's words are also available as a plain list for screen readers.
- `ScrollFillText` is purely visual: the text is in the DOM at full contrast for assistive
  tech, and only the colour animates.
- The live clock is `aria-hidden` and not a live region.
- Focus rings: 2 px accent outline with offset on every interactive element.
- Targets are at least 44 px. Contrast: see the token rule in section 4. The existing
  `prefers-contrast: more` and `prefers-reduced-transparency` blocks stay, adapted.
- The template extras you chose (custom cursor, counter preloader, smooth scroll) are
  ported with these guards:
  - **Custom cursor** (`CursorFollower`): only on `(hover: hover) and (pointer: fine)`.
    The native cursor stays visible over text inputs, textareas and selectable prose. The
    follower is `aria-hidden` and `pointer-events: none`. It is off under reduced motion
    and `forced-colors`, where the native cursor returns.
  - **Counter preloader**: first visit per browser session only (`sessionStorage`), capped
    at about 1.2 s, rendered as an overlay above content that is already painting
    underneath (so it never delays the real render). Skipped under reduced motion.
    `aria-hidden`, with `aria-busy` on `<main>` while it shows. Separate from the Suspense
    `Preloader`, which is restyled to match.
  - **Smooth scroll**: Lenis (about 3 KB, the only new dependency in the plan). It drives
    native scroll, so `position: sticky`, framer `useScroll`, keyboard scrolling and
    find-in-page keep working. The router's scroll-to-top on navigation calls
    `lenis.scrollTo(0, { immediate: true })`; hash links go through Lenis. Off under
    reduced motion and on touch devices, where native momentum scroll is better.

## 9. Reduced motion

With `prefers-reduced-motion: reduce` (framer `useReducedMotion` plus the CSS media block):
- Marquee and ribbon are static; the ribbon shows one line, not rotated.
- `ScrollFillText` renders at full colour.
- `StackCards` become a plain list, with no sticky or scale.
- Reveals become opacity-only (already the pattern in `Layout` and `Reveal`).
- CountUp shows the final value.
- The typed line shows the full text.
- The accordion opens without height animation.
- No custom cursor, no counter preloader, no Lenis (native scrolling).

## 10. Must keep working (checked every phase)

1. URLs: `/`, `/bio`, `/credentials`, `/portfolio`, `/portfolio/:slug` (7),
   `/blog?q=`, `/blog/:slug` (15), `/contact`.
2. `npm run build` (vite build, sitemap, prerender, `tsc`) and `npm run lint` pass.
3. Prerender: `dist/**/index.html` titles, descriptions, canonicals and JSON-LD are
   byte-identical before and after. Phase check: `grep -rho '<title>[^<]*' dist | sort`
   diffed against master. Keep `<Seo title="…" description="…">` literals.
4. `dist/rss.xml`, `dist/llms-full.txt`, `dist/sitemap.xml` unchanged; `public/llms.txt`
   unchanged.
5. MDX: the `PortfolioHeader` name and props, and the legacy case-study class names, still
   render.
6. Integrations: Formspree submit, Disqus, Calendly env link, Vercel analytics, Hotjar,
   and the theme stored in localStorage.

## 11. Phases (each one a reviewable PR)

Each PR includes before/after screenshots at 375, 768 and 1440 px, dark and light, and the
section 10 checks.

| # | PR | Scope | Notes |
|---|---|---|---|
| 0 | Plan | this document | — |
| 1 | **Foundations** ✅ | template palette in both themes (shadcn names remapped), display, lede, label and accent-serif utilities, the template's font request (Inter opsz 100–900, Lora, JetBrains Mono), `theme-color`, skip link, pill-shaped buttons | The whole site re-skins with no layout change. The `editorial/` primitives move to phases 2–3, where they are first used, so none ships unused |
| 2 | **Chrome** | `editorial/` primitives (SectionLabel, DisplayHeading, SectionHeader, PillButton variant), Header (top bar, meta, full-screen Dialog menu), `ContactPanel` + footer, Layout (full-width gutters, lavender glow removed) | Replaces the floating pill header from the recent PR |
| 3 | **Landing, part 1** | Hero, Ribbon primitive and section, About (`ScrollFillText`), Experience (`AccordionRows`) | Bento still renders below the new sections until part 2 |
| 4 | **Landing, part 2** | Built in public `StackCards` (#358 order), Selected work rows, Skills, Writing, Studio, Education and Facts; delete `LandingBento` and `OpenSourceSection` | — |
| 5 | **Bio + Credentials** | both pages on the shared rows and accordion | delete `Timeline`, `ProfileContactCredentialsRow` |
| 6 | **Portfolio** | list, case study header and footer, `case-study.css` rewrite | check all 7 studies by eye |
| 7 | **Blog** | list, post, prose styles, BlogNavbar | check a code-heavy ML post and a security post |
| 8 | **Contact** | page and form restyle | send one test submission through Formspree |
| 9 | **Template extras** | `CursorFollower`, counter preloader, Lenis smooth scroll, back-to-top button, all with the section 8 guards | Kept in its own PR so it can be reviewed, measured (INP and LCP before and after) and reverted on its own |
| 10 | **Cleanup and QA** | delete `BentoCard`, `SectionHeading` and the dead CSS and tokens; axe and Lighthouse pass (a11y ≥ 95, CLS < 0.05); 320 px sweep; reduced-motion sweep; update `docs/preview.jpg` | — |

Phases 5–9 depend only on 1–2, so they can run in parallel once chrome lands. Phases 3–4
are the landing page and go in order.

## 12. Decisions

Answered:
1. **Licence**: you hold one. We follow the template closely but build it in our own
   components, with no demo content (section 1).
2. **Accent**: keep the lavender `--brand` as the only accent (section 4).
3. **Light mode**: keep the toggle; light mode is a cream canvas with ink text (section 7).
4. **Template extras**: include the custom cursor, counter preloader and smooth scroll,
   with the guards in section 8, in their own phase 9.

Still open (the plan proceeds with these defaults unless you say otherwise):
5. **Header**: the top bar and full-screen menu replace the floating pill header merged
   recently.
6. **No-content sections**: testimonials, service prices and skill percentages are left
   out rather than filled with new copy. If you want a testimonials section, supply the
   quotes.
