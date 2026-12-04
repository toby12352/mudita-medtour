# Design changelog

Record every top-layer design change here, newest first: the date, what changed, and why. See [README.md](README.md) for what counts as top-layer.

## 2026-12-05: Post covers in the public image folder

- Both `/admin` post collections set `media_folder` and `public_folder` to `public/images/posts` and `/images/posts`. A collection with `path` does not inherit the global pair, so without those keys Sveltia saved covers beside the Markdown as a bare file name.
- The content schema accepts a present `image` only when it is a single `/images/posts/<file>` path; a bare file name fails the build. Missing or blank `image` stays omitted.
- Documented in [content.md](content.md) and the README; `.cursor/rules/content.mdc` updated.

## 2026-12-05: Batch posts on the content branch

- `/admin` (Sveltia CMS) uses simple publish mode and saves to the `content` branch instead of opening one pull request per post. Authors can save many posts, then merge one `content` → `main` pull request for a single production deploy.
- Documented in [content.md](content.md) and the README; `.cursor/rules/i18n.mdc` updated.

## 2026-12-05: Shared post card

- `ArticleCard` is the one listing card: image when set, type label, date, title link, and description. The blog grid, Articles, Patient Testimonials, News & Updates, and the home testimonials band all use it. The blog featured news band stays blog-only.
- Documented in [cards.md](cards.md), [layout.md](layout.md#home-testimonials-section), and [content.md](content.md#blog-hub); `.cursor/rules/ui.mdc` updated.

## 2026-12-05: Blog filter fade and pill press

- Blog hub category pills use the same hover and press lift as resource cards, with a ~300ms color ease when the selected pill changes.
- Changing a filter crossfades the results block (`[data-blog-results]`) for ~400ms via the View Transitions API (same easing as cards); the title and pills stay still. Instant under reduced motion or without the API. A second click skips the in-flight fade so the latest filter wins.
- Documented in [content.md](content.md#blog-hub), [layout.md](layout.md#motion), and [principles.md](principles.md); `.cursor/rules/ui.mdc` updated.

## 2026-12-05: Contact press and slide-down menus

- Contact channel rows use `.pressable` for the same hover and press lift as resource cards (`shadow-card`, name turns accent).
- The contact Viber `<details>` and the desktop Resources menu share a ~300ms slide-down (height/grid plus fade); closed Resources panels stay `inert`. Instant under reduced motion.
- Documented in [cards.md](cards.md#contact-channel-rows), [content.md](content.md#contact-page), [navigation.md](navigation.md#resources-menu), [layout.md](layout.md), and [principles.md](principles.md); `.cursor/rules/ui.mdc` updated.

## 2026-12-05: Cream contact page

- The contact page passes `tone="cream"` to `MainLayout`, so the page surface matches the home cream. Channel rows stay `bg-surface`. Documented in [layout.md](layout.md#resources-indexes), [color.md](color.md), and [content.md](content.md#contact-page); `.cursor/rules/ui.mdc` updated.

## 2026-12-05: Home testimonials loop from four posts

- The home testimonials marquee starts when there are more than three posts (four to six), not five or more. One to three stay in the static grid. Documented in [layout.md](layout.md#home-testimonials-section) and [principles.md](principles.md); `.cursor/rules/ui.mdc` updated.

## 2026-12-05: Staggered menu toggle hover and Myanmar leading

- The mobile staggered menu toggle hovers to accent text like the main nav links (no muted fill). Myanmar panel labels use `line-height: 1.65` and the Menu/Close label uses `1.45` so Burmese glyphs are not clipped. Documented in [navigation.md](navigation.md).

## 2026-12-05: Staggered mobile menu

- Below `lg`, the in-flow hamburger list is replaced by a full-viewport staggered overlay (`StaggeredMenu`, React Bits + GSAP): cream panel, burgundy and accent underlays, numbered serif destinations flattened from `mainNavigation`, and Line / Messenger / Facebook text links. The sticky header, language pill, and desktop Resources disclosure stay. Open/close is instant under reduced motion.
- Documented in [navigation.md](navigation.md) and [principles.md](principles.md); `.cursor/rules/ui.mdc` updated.

## 2026-12-05: Two-column how-it-works on phones

- The home journey table keeps two columns below `sm`: a fixed `w-28` name column, wrapping step sentences, and a full-width title and testimonials button so the label stays on one line at 320px. From `sm`, the previous centered rose-column header and button return. Documented in [layout.md](layout.md#home-how-it-works-section); `.cursor/rules/ui.mdc` updated.

## 2026-12-05: Pressable resource cards

- Resource listing cards (`ArticleCard`, blog featured band, blog grid) make the whole card the hit target by stretching the title link with `.post-card__link::after`. The accessible name stays the title.
- Shared hover, press, featured-image zoom, and once-only viewport entrance live in `global.css` (CSS only; no Motion dependency). Entrance is gated by `html.js` and skipped under reduced motion and on the home testimonials marquee.
- Documented in [cards.md](cards.md), [layout.md](layout.md), and [principles.md](principles.md); `.cursor/rules/ui.mdc` updated.

## 2026-12-05: Cream post page body

- Individual post pages pass `tone="cream"` to `MainLayout`, so the reading area under the burgundy hero matches the home cream surface. Documented in [layout.md](layout.md#post-page) and [color.md](color.md); `.cursor/rules/ui.mdc` updated.

## 2026-12-05: No column line on how-it-works

- The home journey table keeps horizontal row hairlines and drops the vertical line between the step names and the tinted column. Documented in [layout.md](layout.md#home-how-it-works-section).

## 2026-12-04: Cream Resources indexes and home testimonials

- Resources indexes (Blog, Articles, Patient Testimonials, News & Updates) use the home cream page surface via `MainLayout` `tone="cream"`. Individual posts keep the burgundy hero.
- The home “Latest articles” band is replaced by a centered Patient Testimonials section (`HomeTestimonials`): up to six `ArticleCard`s, a CSS marquee when there are more than three, a static grid below that, omitted when empty. No view-all link.
- Documented in [layout.md](layout.md), [color.md](color.md), [cards.md](cards.md), and [principles.md](principles.md); `.cursor/rules/ui.mdc` updated.

## 2026-12-04: Blog hub and Resources menu

- The header top level is Home, Resources, Contact. Resources is a disclosure with Blog, Articles, Patient Testimonials, and News & Updates. It is the current section on those indexes and their posts.
- New bilingual blog hub at `/blog/` and `/my/blog/`: type filter pills, a full-width featured latest news story, then a three-column grid of image cards. The three type indexes remain. Documented in [navigation.md](navigation.md), [cards.md](cards.md), and [content.md](content.md).

## 2026-12-04: Post page hero and overlapping cover

- Post pages (`PostView`) open with a full-bleed `primary-700` hero: section link, white title, and published/updated dates. The frontmatter `image` is a 16:9 cover that straddles the hero and the body in the reading column; without an image the hero uses normal padding and the body starts below. Share buttons are not included. Documented in [layout.md](layout.md#post-page), [content.md](content.md), [color.md](color.md), and [typography.md](typography.md); `.cursor/rules/content.mdc` and `ui.mdc` updated.

## 2026-12-04: Required post image in the editor

- The Articles, Patient Testimonials, and News & Updates forms at `/admin` require a post photo under Description. The path is stored as frontmatter `image` (for example `/images/posts/hip-replacement.jpg`). The schema treats a missing or empty value as omitted so existing posts keep building. Documented in [content.md](content.md). Post pages show the photo as of the overlapping-cover change above.

## 2026-12-04: Centered header with language pill

- The sticky header is a three-part bar from `lg`: logo at the start, centered main links, and a primary language pill at the end. The current section uses accent text plus a 2px accent underline. The header "Read articles" gold button is removed; that action stays in the home hero only.
- The language switcher is a `bg-primary-700` capsule with both English and Myanmar always visible; the current language is a white inner pill. Inline navigation opens from `lg` instead of `md` so five labels fit beside the logo and pill.
- Documented in [navigation.md](navigation.md), [buttons.md](buttons.md), [color.md](color.md), [layout.md](layout.md), and [languages.md](languages.md); `.cursor/rules/ui.mdc` updated.

## 2026-12-04: Patient Testimonials and News & Updates in the header

- The main navigation now lists Patient Testimonials and News & Updates between Articles and Contact. Labels reuse each section's page title keys. Documented in [navigation.md](navigation.md) and [content.md](content.md).

## 2026-12-04: Serif headings and row labels

- Headings (`h1`–`h4`) and row labels use `--font-serif` (Source Serif 4 Latin 400/600 with Noto Serif Myanmar 400/600). Body text, navigation, buttons, and metadata stay on `--font-sans`. Row labels that are not `th[scope="row"]` use the shared `.row-label` class.
- Documented in [typography.md](typography.md) and [layout.md](layout.md); `.cursor/rules/ui.mdc` and `core.mdc` updated.

## 2026-12-04: Stronger how-it-works table lines

- Journey table row and column hairlines use `border-primary-700/40` instead of `border-border`, so the grid stays visible on cream and the rose column. Documented in [layout.md](layout.md#home-how-it-works-section).

## 2026-12-04: Fit and center how-it-works table

- The home journey table uses `w-max max-w-full mx-auto` so it sizes to the longest content row and centers in the cream band instead of stretching full width. Documented in [layout.md](layout.md#home-how-it-works-section).

## 2026-12-04: Compact how-it-works table lines

- The home journey table uses spanning `border-border` row hairlines across both columns and a vertical hairline between them from `md`, with no outline stroke on the tinted column. Cell padding is tightened (`px-5` / `py-4`–`py-5`). Documented in [layout.md](layout.md#home-how-it-works-section).

## 2026-12-04: How care abroad works table

- The home journey is a two-column table on the same cream band as the hero (`bg-secondary-50`), with step names outside a continuous `bg-primary-100` column and a primary "Read patient testimonials" button. Icon tiles and the dashed path are removed. The hero no longer draws a gold bottom border so the cream joins. Documented in [layout.md](layout.md#home-how-it-works-section) and [buttons.md](buttons.md); `.cursor/rules/ui.mdc` updated.

## 2026-12-04: Section spacing scale

- [layout.md](layout.md#vertical-rhythm) now records proximity, one owner per gap, and role sizes (tight pairs through stacked home bands). Card grids use `gap-8`; prose `h2`/`h3` margins step up; the footer drops `mt-16`. Home hero, logos, and banner each own one gap so the brand banner has a clear top pad. Documented in [principles.md](principles.md), [cards.md](cards.md), [typography.md](typography.md), [navigation.md](navigation.md); `.cursor/rules/ui.mdc` updated.

## 2026-12-04: Full-width home banner frame

- `HomeBanner` no longer uses `Container` / `max-w-page`. It spans the viewport with a small even `p-4` cream frame on all sides. Documented in [layout.md](layout.md#home-banner); `.cursor/rules/ui.mdc` updated.

## 2026-12-04: Home brand banner after the logo row

- The cream home hero now ends with a framed brand collage (`HomeBanner`, `assets/home/banner.jpg`) below the hospital logos. Cream padding matches the page container; `.home-banner` gives three gentle corners and a much larger bottom-left sweep. Documented in [layout.md](layout.md#home-banner).
- Principle 1 still opens with title, slogan, button, and logos (no full-screen photo). Principle 5 still bans stock photos as proof of real patients or facilities; this one supplied brand graphic is allowed only here and is not evidence of a hospital or outcome. [principles.md](principles.md) and `.cursor/rules/ui.mdc` updated.

## 2026-12-04: Hospital logo loop

- The gold top border above the home hospital block is removed. `HeroHospitals` is a centered `home.hospitals.title` row and a horizontal React Bits `LogoLoop` of the seven hospital logos. The loop pauses on hover and keyboard focus; under reduced motion a still wrapping row replaces it.
- Deliberately reverses the still-row decision from the header and home hero redesign earlier the same day: this strip is again the site's one moving element. Documented in [layout.md](layout.md#home-hero) and [principles.md](principles.md); `.cursor/rules/ui.mdc` updated.

## 2026-12-04: Three post types in /admin

- Authors choose Articles, Patient Testimonials, or News & Updates from a Type dropdown at `/admin`. Each type is stored under `src/content/posts/{locale}/{type}/` and published at `/{type}/<slug>/` (and `/my/...`). Documented in [content.md](content.md#posts-articles-testimonials-news) and [languages.md](languages.md).
- Patient Testimonials (`/patient-testimonials/`) and News & Updates (`/news-and-updates/`) use the same listing and detail templates as articles. They are not in the header menu yet; the language switcher still falls back to each section's index. Documented in [navigation.md](navigation.md#language-switcher).
- `.cursor/rules/content.mdc` and `i18n.mdc` updated.

## 2026-12-04: Header and home hero redesign

- The sticky header is a slim cream bar (`bg-secondary-50`) with a `size-12` logo, the existing Home / Articles / Contact links, the language switcher, and a gold pill "Read articles" button. On small screens the gold button sits inside the open menu. Documented in [navigation.md](navigation.md).
- The illustrated skyline welcome banner and the drifting hospital marquee are removed. The home page opens with a centered cream hero: serif "Medical Tourism" title, large Burmese slogan, gold button, and a still hospital logo row (`HeroHospitals`). Documented in [layout.md](layout.md#home-hero).
- New `gold` button variant (`bg-secondary`, `text-ink`, `rounded-full`, `hover:bg-secondary-600`) and `--font-serif` (Source Serif 4 Latin 400). Darker gold hover token `--color-secondary-600` (~11:1 with ink). Documented in [buttons.md](buttons.md), [color.md](color.md), and [typography.md](typography.md).
- Principle 1 no longer allows a full-screen illustration or a moving logo strip on the home page. [principles.md](principles.md) and `.cursor/rules/ui.mdc` updated.

## 2026-11-13: Blank article fields no longer fail the build

- A Netlify deploy failed because the editor saved a cleared Updated date as `updatedDate: ''`, which the schema read as an invalid date. `src/content.config.ts` now treats a missing, `null`, or empty value as omitted for every article field: `title`, `description`, `pubDate`, `updatedDate`, and `draft` (which falls back to `false`). Present but invalid values still fail.
- The article page hides the description, published date, or updated date when they are missing; the article card hides its date and description. Articles without `pubDate` sort last. A missing title leaves an empty heading, so authors should still fill it in; the editor still asks for it.
- Documented in [content.md](content.md#articles); `.cursor/rules/content.mdc` updated.

## 2026-11-13: Article editor at /admin

- Authors publish from `/admin` (Sveltia CMS 0.264.0). Login is GitHub. A save commits Markdown and images; Netlify rebuilds. No database and no Git Gateway. Documented in [content.md](content.md#articles) and the README.
- An article is one file in `en/` or `my/`. A matching translation is optional, and the language switcher falls back to that language's article list. The production build no longer fails when the other language is missing.
- `.cursor/rules/core.mdc`, `i18n.mdc`, and `content.mdc` updated.

## 2026-11-13: Hospital logos link out

- All seven hospital logos now link to the URLs the site owner supplied, in a new tab. The URLs are in `src/lib/hospitals.ts`.
- A hidden `sr-only` label, `common.opensInNewTab`, tells screen-reader users that each link opens a new tab. Nothing changes visually. Documented in [layout.md](layout.md#home-hospital-strip).
- Two links point to a different site than their logo names: the Phyathai Sriracha logo goes to the Phyathai group site, and the Samitivej Hospitals logo goes to Samitivej Chinatown. Three links open Thai-language pages.
- `.cursor/rules/ui.mdc` updated.

## 2026-11-13: Hospital strip heading, no pause button

- The hospital strip now opens like the how-it-works section: an `h2` "Featured Hospital Partners" (`home.hospitals.title`), the short primary bar, and a lead sentence about internationally accredited and ISO-certified facilities (`home.hospitals.lead`). The section uses standard `py-16` padding. Replaces the small "Hospitals" label. Documented in [layout.md](layout.md#home-hospital-strip).
- The pause button and its script are removed at the site owner's request. Hover and keyboard focus still pause the row, and reduced motion still shows a still row. This deliberately falls short of WCAG 2.2.2 for touch users (principle 6).
- The partner and accreditation wording is the site owner's choice. It is not yet checkable as principle 4 asks; naming the accrediting bodies with verification links is an open item for the hospital pages.
- `.cursor/rules/ui.mdc` and [principles.md](principles.md) updated.

## 2026-11-13: Home hospital strip

- New home-only component `HospitalStrip` between the welcome banner and how-it-works: a "Hospitals" label and one slow, endless row of seven Thai hospital logos (Piyavate, Phyathai Sriracha, Bangkok Hospital, Samitivej, Vejthani, Praram 9, Kluaynamthai). Documented in [layout.md](layout.md#home-hospital-strip).
- Principle 1 changed deliberately: this strip is the site's one moving element. It is a CSS marquee, not a slideshow, and it pauses on hover, on focus, and with a pause button (WCAG 2.2.2). Under reduced motion it becomes a still, wrapping row. Rating carousels and decorative motion elsewhere stay out.
- Labelled "Hospitals", not "partners" or "sponsors", because the page does not yet show a checkable relationship (principle 4).
- Logos are not links yet. `src/lib/hospitals.ts` has an optional `href` per hospital; adding a URL turns that logo into a link to the official site in a new tab.
- Logos load eagerly at low priority: lazy loading inside the moving, clipped row let logos slide into view blank.
- `.cursor/rules/ui.mdc`: new hospital-strip rule, and the carousel ban names this exception.

## 2026-11-13: Real contact details and Viber chooser

- Messenger and Facebook now link to the Mudita Medtour Facebook profile. On phones and tablets they try the Facebook app first (`fb://profile/<id>`, `src/scripts/app-links.ts`) and fall back to the website; desktops open the website.
- Viber has three numbers (two Myanmar, one Thai). The contact row and the footer icon are native `<details>` that list them through a new shared component, `ViberNumbers`. A dropdown rather than a modal: no JavaScript needed, and it stays clear of principle 5's ban on pop-ups.
- The Phone row is removed from the contact page, with its icon and strings. LINE is still a placeholder.
- `contactChannels` in `src/lib/site.ts` is now a union: link channels (`href`, optional `appHref`) and the Viber channel (`numbers`). `socialLinks` is derived from it.
- `.cursor/rules/content.mdc` and `.cursor/rules/ui.mdc` updated.

## 2026-11-13: Home banner slogan

- The home welcome panel now opens with the slogan "ကျန်းမာစွာအသက်ကြီးပါ" (`site.slogan` in `src/lib/site.ts`) instead of the site name, which the header logo already shows. Documented in [layout.md](layout.md#home-welcome-banner).
- Burmese on both locales by choice, marked `lang="my"` so the Myanmar font and heading-safe leading apply on English pages too. Not a translation key.
- Shown once, on the first screen. Not repeated beside the logo (no taglines there), in the footer, or on other pages, so it stays noticeable rather than becoming page chrome.
- `.cursor/rules/ui.mdc`: banner rule updated.

## 2026-11-13: Contact page

- New bilingual contact page at `/contact/` and `/my/contact/`, with Contact as the third main navigation item. Documented in [content.md](content.md#contact-page).
- No form: a single-column list of links that open the phone dialer, LINE, Viber, Messenger, or Facebook. Each row is one tappable link with an icon tile, the channel name, the number or account, and a verb. Bing's contact-page results and Bumrungrad's contact page informed the layout. Floating chat widgets and a row of loud buttons were rejected under principles 2 and 5.
- New shared component `BrandIcon` (`src/components/common/BrandIcon.astro`): the Simple Icons paths moved out of the footer, plus a phone outline. Footer and contact page both use it.
- Contact details live in `contactChannels` in `src/lib/site.ts`, as placeholders until the real numbers and accounts are supplied. Footer `socialLinks` read their URLs from it.
- `.cursor/rules/content.mdc`: contact details are edited only in `site.ts`.

## 2026-11-12: Shorter, sharper desktop banner

- From `lg` the home banner's height follows the illustration's 16:10 shape (an empty `lg:aspect-16/10` spacer in the picture column) instead of the screen height. At 1440 × 900 it is 535px tall instead of 810, and the whole picture shows uncropped.
- Why: filling the screen height made `object-fit: cover` scale the picture by height. Up to a third of it was cropped away, and it was drawn up to 2x larger than the file on Retina screens (1.63x at 1440 × 900). Now 1440 × 900 at 2x is 1.08x.
- `sizes` now describes the drawn width (`(min-width: 80rem) 60vw, (min-width: 64rem) 60rem, 160vw`). The old column-width `sizes` made the browser download a file narrower than the drawn picture, so even normal screens enlarged it ([Image Load Lab](https://imageloadlab.com/object-fit-cover-wasted-bytes/)).
- Phones and tablets keep the full-screen banner. Text panel padding at `lg` is now `py-12`, through the base `sm:py-12`.
- `.cursor/rules/ui.mdc`: banner rule updated.

## 2026-11-12: Full-screen home banner

- The home banner now fills the first screen below the header with a riverside Yangon skyline illustration (`assets/home/skyline.png`), replacing the small SVG drawing. Documented in [layout.md](layout.md#home-welcome-banner).
- New utility `min-h-first-screen` in `global.css`: `100svh` minus the header, as a minimum so translations can grow it. `svh` rather than `vh` so mobile browser bars do not hide the bottom.
- Responsive approach from hero-image guidance (web.dev art direction, imageguide.dev hero sizes): `object-fit: cover` with a center focal point, since the monuments sit mid-frame; a `srcset` of 640, 1024, and 1585px in AVIF and WebP with `sizes` per layout; `priority` loading for LCP. Separate phone and tablet crops were dropped: the source is too small for a crop to add detail, and the banner's image area is landscape on most phones.
- Text never sits on the picture. Phones and tablets stack the picture above a gold panel; from `lg` the panel sits at the inline start, half width on large tablets so the Myanmar heading keeps the button on screen at 1024 × 768, and 2/5 from `xl`.
- Principle 1 changed deliberately: the home illustration may fill the first screen. Text stays on a solid panel; full-screen photos, search heroes, and carousels stay out.
- `.cursor/rules/ui.mdc`: home banner rule updated.

## 2026-11-12: Simple footer bar

- The footer is now one slim `bg-primary-700` bar: `© {year} Mudita Medtour` at the start and four social icon links at the end (Line, Viber, Messenger, Facebook), following a client reference but in the brand burgundy instead of its purple gradient. Documented in [navigation.md](navigation.md#footer).
- The footer logo and the repeated main navigation were removed; the header keeps both. The unused `nav.footer` key was removed and `footer.*` keys added in both languages.
- Social links live in `socialLinks` in `src/lib/site.ts` with placeholder `#` hrefs until the real profile URLs are supplied. Icons are inline Simple Icons SVGs (CC0), with no icon dependency.
- New color pairs: white on `primary-700` (10.8:1) for text and icons, and gold `secondary` on `primary-700` (6.2:1) as the icon hover. This is a deliberate exception to "gold is never text or an icon", limited to the dark footer bar. Footer controls use a white focus outline because accent on primary does not show; recorded in [color.md](color.md).
- `.cursor/rules/ui.mdc`: logo is header-only, and a new footer rule.

## 2026-11-12: Home how-it-works section

- New home section after the welcome banner: six numbered steps (Contact, Planning, Travel, Procedure, Post-op, Follow-up) in `src/components/home/HowItWorks.astro`, with English and Myanmar strings under `home.steps.*`. Documented in [layout.md](layout.md#home-how-it-works-section).
- Look adapted from a numbered icon-tile diagram: burgundy `primary-700` tiles with white icons (10.8:1), numbered badges, and a dashed burgundy path. No new tokens or color pairs; accent stays for interaction.
- Layout follows current process-section practice: numbered steps, one sentence each, visibly joined. Six across is too narrow, so desktop (`lg`) uses two rows of three; phones and tablets get a single column with a vertical rail. It is an `<ol>`, not cards, because the steps have no destination.
- `.cursor/rules/ui.mdc`: rule for the new section next to the home banner rule.

## 2026-11-12: Logo

- The brand logo (`assets/logo/logo.jpg`) replaces the text site name at the start of the header (80px) and is added above the footer copyright (96px). Both link home. Placement follows health and hospital sites (Mayo Clinic, Bumrungrad): a small mark at the start of the bar, not a hero. Rules are in [navigation.md](navigation.md#logo).
- `site.name` is now "Mudita Medtour", shared by both languages. It is the logo alt text, page-title suffix, `og:site_name`, and copyright name.
- The teal placeholder `public/favicon.svg` was removed. `Seo.astro` now generates a 32px PNG favicon and a 180px Apple touch icon from the logo. The logo is the default `og:image` / `twitter:image` (summary card) when a page passes no image.
- The header bar is taller (about 88px) because the square, stacked lockup needs 80px for the wordmark to stay legible. A transparent horizontal SVG would allow a shorter bar later.

## 2026-11-12: Home welcome banner

- The home hero is now a larger welcome banner: site name, a plain-language `h1` (`home.heroTitle`), the lead paragraph, and an original decorative riverside skyline (`src/components/home/Skyline.astro`) with a still reflection along the bottom of the gold band. Documented in [layout.md](layout.md).
- "Read articles" is the banner's single `primary` `lg` button, at the inline end from `sm` and full width below. Until an inquiry flow exists it is the home page's main action; see [buttons.md](buttons.md).
- Principle 1 now names the banner illustration as the one place decorative imagery is allowed, and only below the text. Full-screen photos, search heroes, and carousels stay out.
- The skyline uses existing tokens only (`ink`, `ink-muted`, `primary-700`, `primary-100`, `secondary`, `secondary-50`). No new color pairs carry text.
- `.cursor/rules/ui.mdc`: the button example and the new home-illustration rule match these docs.

## 2026-11-12: English and Myanmar

- The site is bilingual: English at `/`, Myanmar at `/my/` (Astro i18n, `prefixDefaultLocale: false`, no fallback). Every page, UI string, and article must exist in both; documented in [languages.md](languages.md) and enforced for agents by `.cursor/rules/i18n.mdc`.
- Interface copy moved into `src/i18n/ui.ts`; `mainNavigation` items now have a `labelKey` instead of a `label`. `site.description`, `site.lang`, and `site.locale` were replaced by the dictionary and the current locale.
- Articles moved to `src/content/articles/en/` and `my/`, paired by file name. Production builds fail when a published article has no published translation.
- Page markup moved to shared views in `src/views/`, with one thin route per locale.
- Header: new `LanguageSwitcher` in the sticky bar, outside the mobile menu, so switching language is one tap on every page. It is a set of links, not a button, because it moves to another page.
- `MainLayout` sets `<html lang>` from the locale and accepts `alternates`; `Seo` emits `hreflang` alternates and `og:locale` per language. `formatDate` takes a locale and keeps Western digits.
- Typography: Noto Sans Myanmar (self-hosted, Myanmar subset) appended to `--font-sans`; headings on Myanmar pages use normal leading and tracking so stacked characters are not clipped.
- Principle 8 changed from "ready for other languages" to "every page in English and Myanmar".

## 2026-11-12: Brand palette

- Replaced the interim teal with the brand palette: primary `#7C0D29` (burgundy), accent `#A01839` (crimson), secondary `#F5BA45` (gold).
- Primary is the resting brand and link color (10.8:1 on white). `primary-700` keeps its name; the unused teal stops `primary-600`, `-800`, and `-900` were removed.
- Accent is reserved for interaction (7.8:1 on white): primary button hover, link hover, the global focus outline, and the current navigation item. Keeping it off resting content keeps hover and focus recognizable.
- Secondary gold fails contrast on white (1.75:1), so it is limited to highlight backgrounds behind dark text (`ink` 10:1, `primary-700` 6.2:1) and decorative bars. The secondary button stays neutral.
- Home hero band now uses `bg-secondary-50` with a `border-secondary` edge; prose blockquotes use a gold bar.

## 2026-11-12: Design system created

- Created the design guidelines (`docs/design/`) and project Cursor rules (`.cursor/rules/`). Based on NHS and Mayo Clinic health-content patterns, the NHS design system, WCAG 2.2 AA, and trust research on medical tourism websites.
- Recorded the teal `primary` palette and the system font stack as interim until a brand identity exists.
- `ArticleCard`: removed the stretched link overlay. The heading link is the only control, per [cards.md](cards.md).
- Home page: "Read articles" changed from a primary button to a text link, because it moves between content pages, per [buttons.md](buttons.md).
