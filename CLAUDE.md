# CLAUDE.md

Maintenance notes for Harrison Goldstein's personal site — [harrisongoldste.in](https://harrisongoldste.in).
Static site, [Zola](https://www.getzola.org/), deployed by GitHub Actions on push to `master`.

## Commands

```
make serve    # zola serve on :1111, live reload
make          # full build into public/
make check    # zola check — validates internal and external links
```

Use `make`, not `zola build`. The published CV at `static/resume.pdf` is generated from
`resume/resume.tex` and is **not** in git, so a bare `zola build` ships a site whose CV link 404s.
The Makefile rebuilds the PDF whenever the `.tex` is newer.

`make check` passes clean. Two caveats about what it can and cannot see:

- `zola check` only walks markdown, so links in `data/*.toml` are invisible to it. When a URL in a
  post also appears in a data file — the Disseminate episode is in both `content/blog/disseminate.md`
  and `data/talks.toml` — fix both; the checker will only ever flag the first.
- `config.toml` has a `[link_checker] skip_prefixes` list of hosts that serve a 403 to non-browser
  clients (Stack Overflow, the ACM Digital Library, and others). Without it the checker reports a
  working link as a bad status or a missing anchor. Links to those hosts are never checked, so add
  one only when you have confirmed in a browser that the link is fine.

## Zola 0.23 runs Tera 2 — read this before touching a template

Tera 2 is not Tera 1, and most Zola documentation and examples online are still Tera 1. What is gone:

| Tera 1 | Use instead |
|---|---|
| `{% macro %}` / `{% import %}` | `{% include %}` a partial; the included file sees the current context, including loop variables |
| `\| filter(attribute="x", value=true)` | list comprehension: `[p for p in pubs.papers if p.selected]` |
| `\| slice(end=3)` | subscript slicing: `blog.pages[0:3]` |
| `\| concat(with=x)` | nothing — there is no list append. Precompute the list in a data file |
| `+` on arrays | also unsupported; `+` is numbers only |

`group_by`, `length`, `default`, `date`, `markdown`, `striptags`, `trim`, `truncate`, `safe`, and
`reverse` all still work. `group_by` returns an **unsorted** map, so never rely on its key order —
`data/publications.toml` carries an explicit `venues` array for exactly this reason.

Tera 2 also has "components" (`{% component %}`), a typed replacement for macros. This site does not
use them; partials in `templates/partials/` cover everything so far.

## Layout

`templates/base.html` is three full-width pieces stacked in a flex column:

```
.masthead.night      dark band: photo, name, directory (and the lede on the home page)
.wrap.layout         grid: <main> | .rail (292px card)
.footer
```

`.wrap` holds the 1160px width and the gutters. Bands bleed; the `.wrap` inside them does not.

Breakpoints are **900px** (the rail stops being a column) and **640px** (the directory becomes the
menu, rows stack). There are no others.

- Below 900px the rail shows **only on the home page**, as a band *above* the papers, so a phone
  visitor sees news and email first. On any other page it is hidden.
- In the DOM the header is **bar → directory → lede**. On a phone the directory is the menu and must
  open directly under its button. Above 640px, `order: 1` moves it below the lede.
- `body_class` is `is-home` on the home page (large header) and `is-blog` on posts (narrow `.wrap`,
  serif text).

A blog post replaces the whole `{% block page %}`: a `.post-head.night` title band, one 760px column
of text, then the directory again with `directory_footer = true` ("I'm also interested in…"). It has
no masthead and no rail. The `/blog/` index is an ordinary page.

## Design system

The main site uses **Fjord**, Harrison's own design system (a Claude artifact titled "Fjord"). The
SCAUP Lab sub-site at `/scaup/` has its own design; none of this applies there.

`sass/_tokens.scss` holds the Fjord tokens this site uses, under Fjord's own names, plus the layout
sizes. `sass/style.scss` is everything else. Use a token, never a raw color.

- **`.night`** redefines the color tokens to Fjord's dark theme for whatever is inside it. Components
  need no dark variants: put them in a `.night` band and they follow. It is used for the band at the
  top of each page, which is dark in both themes.
- **Dark mode** follows the visitor's system setting (`prefers-color-scheme`); there is no toggle. The
  `dark` mixin in `_tokens.scss` holds the palette, shared by `:root` and `.night`. On a dark page the
  band takes the lighter of the two dark fills, so it still reads as a band. SVGs in a post get a light
  plate behind them, because diagrams are usually dark lines on a clear ground.
- **Color**: `--water` is links, `--button` is filled controls (the one blue that takes white text on
  both themes), `--copper` is award badges and focus rings. Keep it to those.
- **Type**: Schibsted Grotesk for everything but long reading; Source Serif 4 for the text of blog
  posts; Fira Code for code. All self-hosted in `static/fonts/`. Nothing below 13px.
- **Shape**: `--radius-md` for controls, `--radius-lg` for cards. Cards are flat `--panel` fills with
  no border. Only the lightbox, which floats, has a shadow.
- Dates, years, and counts that line up use `tabular-nums`.
- **Interactive elements must not change size between states.** Change color, not weight or border
  width. This was an explicit request.
- The directory's off-site icon is [Feather](https://github.com/feathericons/feather)'s
  `external-link` (MIT, credited in `partials/directory.html`). Take any further icon from there, with
  the same 2.2 stroke and round ends.

Reusable pieces: the `button` and `underline` mixins, `.section` + `.section-head` (heading plus
optional `All 14 →` link), `.rows` + `.row` (year / title / meta, or `.row--two`), `.cards`, `.prose`
(markdown), and `.gallery`.

Code blocks are colored by `highlight/fjord-light.json` and `fjord-dark.json`, VS Code-format themes
that `config.toml` loads through `extra_themes`. Zola turns them into `public/giallo-light.css` and
`public/giallo-dark.css`; `base.html` links the dark one behind a `prefers-color-scheme` media query.

## Scripts and motion

There is no JavaScript library. Three small scripts: the menu toggle in `base.html`, the venue filter
in `publications.html`, and `static/js/post.js` (gallery lightbox and reduced-motion video handling),
which only posts load.

All movement is CSS, inside `prefers-reduced-motion: no-preference` in `style.scss`. There is
deliberately **no page-load entrance animation**; one existed and was removed by preference.

The page must work without JavaScript, so scripts *hide* things rather than show them:

- The directory ships **open** and the menu script closes it.
- The venue filter ships with `hidden` and its script reveals it.
- Each gallery thumbnail is a plain link to its full image; the `<dialog>` is built on first click.

## Head metadata, headings, and the 404

**Link stylesheets and scripts with a `?h={{ get_hash(…) }}` suffix**, never a bare `/style.css`.
GitHub Pages lets browsers keep a file for 10 minutes, so without the content hash in the URL a
returning visitor gets a new page with the old stylesheet right after a deploy.

`base.html` emits `<link rel="canonical">` and an Open Graph / Twitter block on every page, so link
previews in social, chat, and mail clients are not bare. Three things there are easy to break:

- **`og:title` is the bare page title**, without the `· Harrison Goldstein` suffix that `<title>`
  carries; `og:site_name` supplies the site name already, so the suffixed form reads as a stutter in
  a card.
- **`og:image` is `static/img/og-card.jpg`**, which is *not* in git-ignored territory but *is*
  generated, from the same source as the portrait. Regenerate it with the recipe in the template
  comment — `sips -Z 1200 … profile.jpeg`. Do not point `og:image` at `profile.jpeg` itself: it is
  3938px and 2.9MB, and scrapers either time out or refuse it. The card is `summary`, not
  `summary_large_image`, because the artwork is a square-ish portrait. A post can override it with
  `og_image` (a path under `static/`, no leading slash) and `og_image_alt` under `[extra]`; make that
  image 1200×630, since it switches the card to `summary_large_image`.
- **The description falls back in three steps**: the page's own `description`, then — for anything
  with a body, which in practice means blog posts — its first 180 characters, then the section's, then
  `config.description`. Posts are hard-wrapped, so that middle branch pipes through `replace` to
  collapse the newlines. `replace` *does* still exist in Tera 2, unlike most of the filters in the
  table above.

The SCAUP sub-site carries the same tags from its own `base.html`, under the lab's name rather than
the site's, and deliberately with **no `og:image`** — the only artwork there is `scaup.svg`, and most
scrapers will not render an SVG.

The main site's favicon is `static/img/hg-favicon.svg`: "HG" on a white rounded tile, matching the
shape of the scaup one. **Its letterforms are outlined paths, not a `<text>` element, and must stay
that way.** An SVG favicon is rendered by the *visitor's* browser using the *visitor's* fonts, so the
original `font-family:'Fira Code'` resolved to a fallback for anyone without that font — and every
fallback is wider than Fira Code's, wide enough to push the G off the right edge of the tile. There
is no text and no font dependency in the file now. To restyle the letters, set the type, convert to
outlines, and paste the paths back; never reintroduce a `<text>` element.

**Exactly one `<h1>` per page.** Every page but the home page opens with one in its content block, so
the masthead `.wordmark` is a `<div>` there. The home page has no other candidate, so `base.html`
makes it the `<h1>` when `current_path == "/"`.

`templates/404.html` is what GitHub Pages serves for any unresolved path. Because it renders at
*arbitrary* URLs, every link and asset reference that reaches it must be root-relative — which the
shell's already are, so the thing to watch is anything new added to the 404 body itself. The header's
directory is the real recovery UI; the body only explains.

## Content

All structured content is TOML in `data/`, loaded with `load_data`.

- **`publications.toml`** — one flat `[[papers]]` list. Keep it in **year-descending order**; nothing
  sorts it at render time. Each paper needs `year`, `title`, `authors`, `venue`, `venue_short`,
  `topic`, `major`; optional `awards`, `kind`, `venue_date`, and `selected = true` to put it on the
  home page. PDF links must be **root-relative** (`/papers/foo.pdf`) — a bare `papers/foo.pdf`
  breaks on `/publications/`.

  **`major = true`** marks refereed conference and journal papers. `/publications/` renders those in
  the main list and everything else — workshops, experience reports, demos, posters, essays — under
  "Workshops, Demos & Other". Every paper sets the flag explicitly (`true` or `false`) so an entry
  that forgets it stands out. The venue filter covers **only** the major list, so the top-level
  `venues` array holds only the `venue_short` values used by major papers; adding a major paper at a
  new venue means adding that venue to the array too, which also fixes the chip order. Non-major
  venues (`PLATEAU`, `HATRA`, `OCaml`, `SCF`, `SysML`, `DBTest`, `Draft`, …) are deliberately absent
  from it. `topic` and `kind` are currently carried in the data but read by no template.

  **A publication lives in two places: `publications.toml` and `resume/resume.tex`.** Nothing
  generates one from the other yet, so when a paper is added or changed in either, update the
  other in the same change. That covers its title, authors, venue, link, and awards. The resume also
  carries a page count and the venue's long name, which the data does not.
- **`news.toml`** — `short` ("Aug 25") for the rail's date column, `date` for the long form, `text`
  in markdown.
- **`directory.toml`** — the "I'm here for…" destinations: `label` and `url`. Order here is order on
  the page, with one convention: **everything that sends the visitor off the site goes last**. Those
  carry the external-link icon. Off-site is detected from a `http`-prefixed `url`; set
  `offsite = true` for one that is off-site in spirit but not in URL, which today means `/scaup/`
  alone. That flag only adds the icon; `target="_blank"` still keys off the real URL. It is **not**
  named `external` because `rail.toml` already uses that to mean "open in a new tab".
- **`rail.toml`** — recruiting line, email block copy, links, closing note. Top-level
  scalars must stay above the `[email]` table and `[[links]]` array or TOML reads them as part of it.
- **`talks.toml`** — one flat `[[items]]` list: `title`, `venue`, optional `with` and `[[items.links]]`, plus `invited` (`true`/`false`,
  set explicitly on every talk; mirrors the "Invited" tag in the resume and renders as "· Invited" in
  the row's sub-line). Add `selected = true` to put a talk on the home page. Like `rail.toml`, that scalar must sit
  **above** the `[[items.links]]` sub-table or TOML reads it as part of the link. Order here is order
  on the page; nothing sorts it. Every talk with at least one link, selected or not, is listed under "Talks &
  Appearances" on `/publications/`. Talks with **no** `[[items.links]]` are carried in the data so it
  stays in sync with the resume, but neither template renders them and the `All N →` count skips them.
- **`scaup.toml`** — everything on the SCAUP Lab sub-site except its lede. Read only by
  `templates/scaup/`. See below.
- **`dissertation.toml`** — self-explanatory.

Home page prose is the body of `content/_index.md`.

**Everything on the home page below the lede is opt-in**, and all three sections work the same way:
papers with `selected = true` in `publications.toml`, talks with `selected = true` in `talks.toml`,
and posts with `featured = true` under `[extra]` in their front matter. Nothing is capped, so the
count is yours to choose — but the blog `.cards` grid is three across, so featured posts look best in
multiples of three. Each section's `All N →` link goes to the full list; for talks that is the
`#talks` anchor on `/publications/`.

## The SCAUP Lab sub-site

`/scaup/` is a separate site — its own design, its own type, its own stylesheet — that happens to be
built by the same Zola invocation. It is a plain section whose templates simply never extend
`base.html`, which is the whole trick: Zola shares nothing between templates that do not inherit
from each other.

```
content/scaup/_index.md    section; body is the lede beside the bird
data/scaup.toml            everything else on the page
templates/scaup/base.html  its own <html>, <head>, fonts, header, footer
templates/scaup/index.html the home page
templates/scaup/page.html  any future sub-page (the section sets page_template)
sass/scaup.scss            → public/scaup.css; standalone, does not import _tokens
static/img/scaup.svg       the bird, in the hero and as the band watermark
static/img/scaup-favicon.svg  the bird's head on a white tile, for the tab icon
```

The favicon is a hand-cut derivative of `scaup.svg`, not a copy of it. The whole bird is an
illegible smudge at 16px, so it crops to the head — the dark crown, the blue-grey bill and the
yellow eye are what survive — inside a 512-square white tile with `rx="96"` corners, the same tile
shape as the main favicon.

Two edits from the source, both deliberate: the viewBox is `1040 190 330 330` on a nested `<svg>`
(the outer one stays `0 0 512 512` so the tile and clip path are in round numbers), and the
translucent far wing rising above the crown is deleted, because inside that crop it reads as a
brown smear rather than as part of the bird. Nothing regenerates the file at build time — if the
artwork ever changes, re-cut it by hand. Only `/scaup/` links it; the main site has its own,
`static/img/hg-favicon.svg`, described under "Head metadata".

Adding a page is `content/scaup/whatever.md` with a title — `page_template` on the section routes it
to the sub-site shell automatically, so no `template =` in the front matter.

**Fjord does not apply here.** The corner sizes (10px on photos, 12px on cards), a
hover shadow on the Connections cards, and IBM Plex Mono for the small labels are all load-bearing
parts of the imported design. Do not normalize them toward `style.scss`. Colors are `--sc-`-prefixed
custom properties on `:root`; `scaup.css` is only ever loaded on `/scaup/`, so that is safe.

Things about the port worth knowing:

- The design was drawn at desktop width only. Both media queries in `scaup.scss` (860px collapses the
  hero, 560px tightens the gutters and stacks the header) are additions, as is the `clamp()` on the
  wordmark. The bird takes `order: -1` below 860px so the identity is not pushed under the lede.
- A person in `scaup.toml` with no `photo` renders the empty tinted well the card is already sized
  for, which is what the source design does for an unfilled image slot. Adding a photo later never
  reflows the grid. Photos want a 4:5 crop.
- Section headings (`.sc-label`) were tiny uppercase mono in the source design and are now serif at
  26px, matching `.sc-prose h2`. Mono survives only in the small metadata bits — person links, card
  hosts, the footer email, the colophon.
- There is **no nav and no link back to the main site.** The header is the eyebrow alone. The
  sections still carry `id`s (`#people`, `#homes`, `#contact`) so they can be linked from elsewhere.

`/group/` is now a `redirect.html` stub pointing at `/scaup/`, the same pattern `content/resume.md`
uses. The `data/directory.toml` entry ("the research group.") points at `/scaup/`.

## Adding a blog post

`content/blog/my-post.md`:

```toml
+++
title = "Post Title"
date = 2026-04-17
+++
```

Add `aliases = ["/old/path.html"]` when replacing a legacy URL. Add `featured = true` under `[extra]`
to put the post on the home page — a new post does **not** appear there on its own. Code blocks are highlighted with
class-based markup against the `public/giallo-*.css` files, which `base.html` links **before**
`style.css` so the prose rules still own the `<pre>` container.

Two things about a post's opening, because the first ~180 characters of the body get reused in
the `/blog/` row summary and in the post's `meta description` / `og:description`:

- **No `<style>` or `<script>` near the top of a post.** `striptags` removes the tags but keeps what
  is *between* them, so a stylesheet in the body leaks its selectors into both. One post used to
  advertise itself as "…who doesn't like chocolate chip cookies?? blockquote…" for exactly this
  reason. The house `.prose` rules cover blockquotes, code, and images; a post should not need its
  own CSS at all.
- Anything that reads badly as a bare sentence — a lone image, a pull quote — is better placed after
  a line or two of prose.

Raw `<img>` tags in a post need an explicit `alt`, since markdown's `![alt](src)` form is not being
used. Decorative images (the stairs beside "Next Steps" in the dance post) take `alt=""` so screen
readers skip them rather than announcing a filename.

### Images in a post

Post images live in `static/img/`, in a folder per post when there are several
(`static/img/3d-printer/`). A folder under `content/blog/` is **not** published: the blog is a
section, not a set of page bundles.

- **Animated clips**: use a muted, looping MP4, not a GIF —
  `<video src="…" poster="…" autoplay loop muted playsinline aria-label="…"></video>`. It is a
  fraction of the size and much sharper. `aria-label` stands in for `alt`, and the poster is the first
  frame (`ffmpeg -i x.mp4 -frames:v 1 poster.jpg`).
- **Several images, click to expand**: `<div class="gallery">` holding `<a href="full.jpg"><img
  src="full-thumb.jpg" alt="…"></a>` per image. Thumbnails are 4:3 (`object-fit: cover`, so make
  them 4:3 to control the crop); an odd last item takes the full row at its own aspect, which suits
  a wide shot. The lightbox uses each thumbnail's `alt` as its caption. An item can also be a
  video: link to the `.mp4` and put the autoplaying `<video>` (with `aria-label`, which becomes
  the caption) inside the link; the lightbox plays it with controls.

Keep every raw-HTML block free of blank lines, or markdown ends the block early.

### Math

Set `math = true` under `[extra]` to load MathJax on that post. Markdown runs first and will mangle
unprotected LaTeX (`$a^*b^*$` becomes `a^<em>b^</em>`), so:

- **Display math** goes in a raw HTML block, passed through verbatim:
  ```
  <div class="math">
  $$
  D_a(r^*) = D_a(r)r^*
  $$
  </div>
  ```
- **Inline math** uses single dollars with `*` and `_` backslash-escaped: `$a^\*b^\*$`. A literal
  LaTeX backslash pair is written `\\\\`.

## Layout of the repo

```
config.toml              base URL, author, footer. No nav — that lives in data/directory.toml
data/                    structured content, loaded by templates
content/                 markdown; _index.md is the home lede, blog/ the posts
templates/
  base.html              shell, masthead, rail include, footer, menu toggle
  index.html             home
  publications.html      full list + venue filter
  blog-list.html, blog-page.html, page.html, redirect.html
  404.html               what GitHub Pages serves for an unresolved path
  scaup/                 the SCAUP Lab sub-site: its own base.html, no inheritance
  partials/
    rail.html            news, email, links
    directory.html       the "I'm here for…" nav / mobile menu
    paper-row.html       shared by index.html and publications.html; expects `paper`
    talk-row.html        shared by index.html and publications.html; expects `item`
highlight/               the code block themes, light and dark
sass/
  _tokens.scss           fonts, Fjord tokens, the .night theme, layout sizes
  style.scss             everything else
  scaup.scss             the sub-site, standalone → public/scaup.css
static/                  copied verbatim: img/, papers/, slides/, fonts/, js/post.js, CNAME
resume/                  resume.tex → static/resume.pdf at build time
```

## Deploy

Push to `master`. `.github/workflows/deploy.yml` compiles the CV in the `texlive/texlive` image,
installs Zola from its release tarball (pinned by version **and** sha256 — update both together),
builds, and deploys `public/` via the Actions-based Pages flow. GitHub Pages must be set to **GitHub
Actions** as its source. Work on a branch; nothing ships until it merges.
