# Layout

Layouts are mobile first, single column by default, and widen only when content benefits. Most visitors browse on phones, often on slow connections.

## Containers

Use `Container` (`src/components/ui/Container.astro`) for horizontal width and padding. Do not repeat `mx-auto max-w-* px-*` by hand.

| Width     | Token           | Value | Use                                    |
| --------- | --------------- | ----- | -------------------------------------- |
| `page`    | `max-w-page`    | 72rem | Default: hubs, listings, home sections |
| `reading` | `max-w-reading` | 46rem | Articles and any long-form text        |

Horizontal padding is built in: `px-4 sm:px-6 lg:px-8`. Use `as="section"` or `as="article"` when the container is also the semantic element.

## Breakpoints

Tailwind defaults, mobile first: base styles for small screens, then `sm` (40rem), `md` (48rem), `lg` (64rem). Do not add custom breakpoints. `lg` is where the header switches from the mobile menu to centered inline navigation.

## Vertical rhythm

Spacing uses Tailwind's default 0.25rem scale. Layout gaps sit on the 8px grid (Tailwind steps 2, 4, 6, 8, 10, 12, 16, 20, 24). Use `mt-3` (12px) only for a tight pair, such as the home hero title and slogan. Do not invent arbitrary values (`pt-[52px]`).

These roles come from health and editorial spacing practice (NHS and GOV.UK responsive scales, NN/g proximity, an 8px editorial grid): related items sit closer than unrelated ones, and a gap grows as the relationship loosens.

### Principles

- **One scale.** Pick a role below; do not invent a size between steps.
- **Proximity.** A title sits closer to its lead than two page sections sit to each other. Do not use the same gap for both.
- **Outside is larger than inside.** Card padding stays `p-6` (24px). The gap between cards is `gap-8` (32px). A section pad is larger than both.
- **One owner of each gap.** The space a reader sees is the sum of both sides. Do not pad the bottom of one block and also add a full section margin on the next. The footer has no `mt-*`; the page's own bottom padding is the gap above it.
- **Mobile first, one step up from `sm`.** Phones use the smaller step. Do not tighten spacing on `/my/`; Myanmar text is taller.
- **Space before chrome.** Separate bands with the section step and the existing muted background or hairline. Do not add a new background just to create a gap.

### Roles

| Context | Classes | Size (phone / from `sm`) |
| ------- | ------- | ------------------------ |
| Tight pair (title and slogan) | `mt-3` to `mt-4` | 12–16px |
| Title to lead paragraph | `mt-4` to `mt-6` | 16–24px |
| Heading to the content it introduces | `mt-8` to `mt-10` | 32–40px |
| Subsection inside one band | `mt-12 sm:mt-16` or `pt-12 sm:pt-16` | 48 / 64px |
| Page inset (listings, articles, contact) | `py-12 sm:py-16` | 48 / 64px |
| Hero and a band that is not stacked on an equal pad | `py-16 sm:py-24` | 64 / 96px |
| Stacked home bands (how-it-works, testimonials) | `py-16` | 64px each side; join is 128px |
| Card grid gap | `gap-8` | 32px |
| Article `h2` in `.prose-content` | `mt-12 sm:mt-16` | 48 / 64px |
| Article `h3` in `.prose-content` | `mt-8 sm:mt-10` | 32 / 40px |
| Article paragraphs in `.prose-content` | `mt-5` | 20px |

Stacked home bands stay at `py-16`. Do not also add `sm:py-24` on both, or the join becomes 192px.

Separate full-width bands with `bg-surface-muted` and `border-border` borders rather than heavy shadows or color blocks. A hero or one featured band per page may use the gold highlight instead: `bg-secondary-50` with a `border-secondary` edge, keeping text in `ink` or `primary-700`. The home page, the four Resources indexes (Blog, Articles, Patient Testimonials, News & Updates), the contact page, and individual post pages use cream (`bg-secondary-50`) as the page surface under the header; cards stay `bg-surface` on top of it.

## Home hero

The home page opens with a centered cream hero (`src/views/HomeView.astro`), shared with the sticky header's `bg-secondary-50`:

- A single column: large centered title, Burmese slogan, gold button, then the hospital logo block. No illustration, search box, or photo behind the text.
- Padding `pt-16 sm:pt-24 pb-0` on the text block; the logo block owns the gap below the button. No bottom border: the cream continues into the how-it-works band.
- The `h1` is `home.heroTitle` ("Medical Tourism" / "ဆေးကုသရေး ခရီးသွားလုပ်ငန်း"), in `font-serif`, `text-primary-700`, `text-5xl sm:text-6xl lg:text-7xl`, `font-normal`. On `/my/` the Latin serif has no Burmese glyphs, so Noto Serif Myanmar renders the title at the same size with `leading-normal`.
- The slogan (`site.slogan` in `src/lib/site.ts`, "ကျန်းမာစွာအသက်ကြီးပါ") sits under the title on both locales as a `<p lang="my">` at the same display size, `font-serif`, `text-primary-700`, `leading-normal`. A `<wbr />` after `ကျန်းမာစွာ` lets it wrap at 320px. Do not italicize it. Show the slogan only here: not beside the logo, in the footer, or on other pages.
- One gold `lg` button (`home.readArticles`) links to the articles index, with a decorative trailing arrow (`aria-hidden`). The site description stays in page metadata; it is not shown in the hero.
- Hospital logos sit below the text via `HeroHospitals` (`src/components/home/HeroHospitals.astro`): a centered uppercase `home.hospitals.title` label on its own row, then a horizontal `LogoLoop` (`src/components/home/LogoLoop.jsx`) of the seven Thai hospital logos from `src/lib/hospitals.ts`. The logo loop and the home testimonials loop are the page's moving elements: each pauses on hover and keyboard focus; under `prefers-reduced-motion` a still layout replaces it. Same links, English alt text, and `common.opensInNewTab` treatment as before. Loop logos are 40px tall. The longer accreditation lead (`home.hospitals.lead`) is not shown on the homepage until hospital pages can back the claims. The block uses `pt-16 sm:pt-24` only (the gap from the button); bottom cream space comes from the banner frame below.

## Home banner

Below the hospital logos, still inside the cream hero, `HomeBanner` (`src/components/home/HomeBanner.astro`) shows the brand collage from `assets/home/banner.jpg`:

- Full viewport width: no `Container` / `max-w-page`. The cream `bg-secondary-50` band is the frame: `px-4` on the sides, `pt-16 sm:pt-24` above (the gap from the logos), and `pb-8 sm:pb-12` below (frame only; How it works owns the next band's top pad).
- The photo uses Astro `<Image>` at full frame width with `h-auto`; the whole artwork stays visible. Only the corners clip. It is not a link. `loading="lazy"` because the hero title is the first screen. Alt text is `home.banner.alt` in both locales (site name, Thailand care banner, slogan, phones, and email as shown in the file).
- Corner shape lives in `.home-banner` in `src/styles/global.css` (logical radii): three gentle corners at `1rem` / `1.25rem` / `1.5rem` (base / `sm` / `lg`), and a much larger bottom-left (`border-end-start-radius`) at `3.25rem` / `5rem` / `7rem`. Do not invent other radii for this frame.

## Home how-it-works section

The cream hero (title through banner) is followed by the patient journey in six steps (`src/components/home/HowItWorks.astro`): Contact, Planning, Travel, Procedure, Post-op, Follow-up.

- Same cream band as the hero: `bg-secondary-50`, `border-border` bottom edge, `py-16` (stacked with the testimonials band; do not bump to `sm:py-24`). The cream join under the banner has no gold line between them.
- A two-column comparison table at every width: step names in the first column on cream, descriptions in one continuous `bg-primary-100` `rounded-card` column (fill only; no outline stroke). Horizontal row hairlines use `border-primary-700/40` so they stay visible on cream and `primary-100` (slate `border-border` blends into the rose fill). There is no vertical line between the label and tinted columns. Step names are serif row labels (`th[scope="row"]`); the step descriptions stay sans and wrap with `break-words`.
- Below `sm`: the table is `w-full table-fixed` with a `w-28` name column so both columns stay side by side at 320px. The title, lead, and testimonials button each span both columns (full-width rose bars with `rounded-t-card` / `rounded-b-card`) so the button label stays on one line. Cell padding is `px-3 py-3`.
- From `sm`: the table is `w-max max-w-full mx-auto` so it hugs the longest content row and sits centered. Title, lead, and button sit only in the rose column; the name column is `w-36 lg:w-44`. Cell padding is header `px-5 py-5`, body and button rows `py-4` / `px-5`.
- Markup is a `<table>` with a `<colgroup>`, row headers for the step names, and paired header/footer rows (`sm:hidden` vs `hidden sm:table-row`) so colspan can change by breakpoint. A primary `Button` (`home.steps.testimonials`) links to the patient testimonials index, with a decorative trailing arrow (`aria-hidden`). That is the home page's one primary button; the gold "Read articles" action stays in the hero.

Keep each step to a short title and one sentence. Do not add response times or promises until an inquiry flow can back them up (see [content.md](content.md#trust-information)). No animation.

## Home testimonials section

After how-it-works, `HomeTestimonials` (`src/components/home/HomeTestimonials.astro`) shows the newest patient testimonials on the same cream band:

- Centered `h2` using `patient-testimonials.title`. No “view all” link.
- Up to six posts from `getPublishedPosts(locale, 'patient-testimonials')`, newest first. Cards are `ArticleCard` with `headingLevel="h3"` (same image card as the testimonials index and the blog grid).
- **Four to six posts:** a full-bleed CSS marquee of fixed-width (`w-80`) cards with `gap-8`, edge fade, pause on hover and focus-within, and a duplicate list marked `inert`. Under `prefers-reduced-motion`, a still grid in `Container` replaces it.
- **One to three posts:** a static `mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-3` inside `Container`. No loop.
- **None:** omit the section.
- Band padding is stacked-home `py-16`; title-to-cards is `mt-8`. This is the last home band, so its bottom pad is the gap above the footer.

## Resources indexes

Blog (`BlogView`), Articles, Patient Testimonials, and News & Updates (`PostsIndexView`) pass `tone="cream"` to `MainLayout`, so `<main>` is `bg-secondary-50` under the matching cream header. Listing inset stays `py-12 sm:py-16`. Cards, filter pills, and the featured news story keep `bg-surface`. Individual post pages also use `tone="cream"` under the burgundy hero. Contact (`ContactView`) uses the same cream surface; channel rows stay `bg-surface`.

## Post page

Every post (articles, patient testimonials, news and updates) uses `PostView` (`src/views/PostView.astro`) with `tone="cream"` so the reading area under the hero matches the home cream page surface:

- Full-bleed burgundy hero (`bg-primary-700`) under the header. Inside `Container width="reading"`: the section name as a gold link back to that index, the title as the `h1` (`text-white`, base heading scale), then published and updated dates (`text-sm text-white`). Omit a date that is missing. The description stays in listings and page metadata; it is not repeated in the hero. No share buttons.
- When frontmatter `image` is set, a 16:9 cover sits in the same reading column and straddles the hero and the cream page surface. `.post-cover` pulls it up by half its height; `.post-hero--with-cover` adds matching bottom padding plus a 2rem gap so the dates stay clear. The photo uses `object-cover`, `rounded-card`, and `loading="eager"`. Alt text is the post title. The path is a public upload (for example `/images/posts/...`); use a plain `<img>`, not `astro:assets`. Pass the same path to `MainLayout` as the social image.
- Without `image`, skip the cover and the overlap. The hero uses the normal hero bottom pad (`pb-16 sm:pb-24`), and the body uses the page-inset pad (`py-12 sm:py-16`) on cream.
- The Markdown body follows in the same reading column inside `.prose-content`, start-aligned on cream. In-body images stay in the flow; they are not the cover.

## Page structure

- `MainLayout` provides the header, `<main id="main-content">`, and footer. Every page uses it.
- Sections with a visible heading use `<section aria-labelledby="...">`.
- Avoid sidebars next to article text. On wide screens, an in-page contents list may sit beside the reading column; on small screens it appears above the content.

## Resilience

- No horizontal scrolling at 320px wide or at 200% zoom.
- No fixed heights on text containers; translations can be 20–35% longer.
- Long words and URLs must wrap (`break-words` where needed).
- Images use `<Image />` or `<Picture />` from `astro:assets` with explicit dimensions; only above-the-fold images use `loading="eager"`.

## Right-to-left ready

Prefer logical utilities so a future right-to-left language works by setting `dir="rtl"`:

- `ms-*` / `me-*` instead of `ml-*` / `mr-*`
- `ps-*` / `pe-*` instead of `pl-*` / `pr-*`
- `start-*` / `end-*` instead of `left-*` / `right-*`
- `text-start` / `text-end` instead of `text-left` / `text-right`
- `border-s` / `border-e` instead of `border-l` / `border-r`

Existing code still uses some physical properties (for example `pl-6` on prose lists); convert them when touching that code.

## Motion

Keep motion minimal and functional. Allowed moving elements:

- The home hospital `LogoLoop` and the home testimonials marquee (when there are more than three testimonials): each is a slow horizontal scroll that pauses on hover and focus, and becomes a still layout under reduced motion.
- Interactive post cards on Resources indexes and the blog hub: subtle hover, press, featured-image zoom, and a once-only viewport entrance. Contact channel rows share hover and press only. Details: [cards.md](cards.md#interaction-and-motion).
- Blog hub category pills: the same hover and press as cards, plus a ~300ms color ease when the pressed pill changes. Changing a filter crossfades the results block (~400ms) via the View Transitions API; title and pills stay still. Instant under reduced motion or without the API. Details: [content.md](content.md#blog-hub).
- The desktop Resources disclosure and the contact Viber `<details>` list: a short slide-down open and close (~300ms). Instant under reduced motion. Details: [navigation.md](navigation.md#resources-menu) and [content.md](content.md#contact-page).

Do not add other scroll-triggered or decorative animation to content pages. The global reduced-motion rule disables animation for users who request it; card transforms are also turned off in that mode.
