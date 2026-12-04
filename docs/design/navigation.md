# Navigation

Visitors should always know where they are, how they got there, and how to reach the main sections. Navigation is small, predictable, and identical on every page.

## Header

`src/components/layout/Header.astro`, rendered by `MainLayout` on every page.

- Sticky at the top with a cream `bg-secondary-50` background and a bottom border, matching the home hero.
- From `lg`, a three-column bar: logo at the start, main navigation centered, language pill at the end. Below `lg`, the bar shows the logo, language pill, and staggered menu toggle; the links open in a full-viewport overlay panel.
- The logo on the left links to the home page. See [Logo](#logo).
- Main navigation items come from `mainNavigation` in `src/lib/navigation.ts`. Add sections there, never by hard-coding links in the header. An item is either a link (`href` + `labelKey`) or a group (`labelKey` + `children` links). The header localizes every label.
- Keep top-level items few (about five or fewer) and order them by importance to patients. Current items: Home, Resources (group), Contact.
- Links use `text-ink` and turn accent on hover. The current section is marked with `aria-current="page"`, `aria-[current=page]:text-accent`, and a 2px accent underline (`border-b-2 border-accent`), so the tab is marked by shape as well as color.
- The header has no action button. "Read articles" lives only in the home hero; see [buttons.md](buttons.md).

## Resources menu

Resources is a disclosure in the main nav, not a page of its own. Its children are Blog (`/blog/`), Articles (`/articles/`), Patient Testimonials (`/patient-testimonials/`), and News & Updates (`/news-and-updates/`), in that order. Labels reuse each destination's title key (`blog.title`, `articles.title`, and so on).

- The trigger is a button styled like the other nav links, with a small chevron. It uses `aria-expanded` and `aria-controls`; click toggles the panel. Escape or a click outside closes it and returns focus to the button.
- From `lg`, the panel is absolute under the trigger: `bg-surface`, `rounded-card`, `border-border`, `shadow-card`. It opens with the shared `.slide-down-panel` (~300ms grid row and fade, same easing as card press); closed panels stay `inert` so links are not tabbable. Under reduced motion the open and close are instant. Below `lg`, Resources has no disclosure: each child appears as its own link in the staggered mobile panel.
- Resources is the current section when the path starts with any child (`/blog/`, `/articles/`, `/patient-testimonials/`, `/news-and-updates/`), including post detail URLs. The matching child link is also `aria-current="page"`.

## Mobile menu

Below `lg`, `StaggeredMenu` (`src/components/layout/StaggeredMenu.jsx`, React Bits + GSAP) replaces the in-flow list. The sticky cream header stays; the language pill stays outside the overlay, always visible.

- The toggle shows a localized Menu / Close label (`nav.menu`, `nav.close`) and a plus icon that rotates into an X. It uses `aria-expanded` and `aria-controls`, stays at least 44px, and sits on the cream bar in `text-ink` in both states. Hover turns the label and icon accent (`hover:text-accent`), matching the main nav links; there is no muted fill behind the toggle.
- Opening plays burgundy and accent underlay layers, then a cream full-viewport panel, then numbered serif link labels. Escape, a click outside the panel, or choosing a link closes the menu and returns focus to the toggle. Body scroll is locked while open. Under `prefers-reduced-motion: reduce`, open and close are instant (no stagger, icon spin, or label cycle).
- Destinations are a flat numbered list from `mainNavigation`: Home, then each Resources child, then Contact. Labels use `--font-serif` at a fluid size; hover, focus, numbering, and the current page use accent. On Myanmar pages (`:lang(my)`), panel labels and the Menu/Close cycling text use looser leading (`1.65` / `1.45`) so stacked Burmese glyphs are not clipped. The panel does not nest a Resources disclosure.
- A social row at the bottom reuses `footer.social` as the heading and short text links for Line, Messenger, and Facebook (same `href`s as the footer; new tab; accessible name includes `common.opensInNewTab`). Viber stays out of this row because it is a list of numbers on the footer and contact page.
- From `lg`, the centered nav and Resources disclosure are unchanged; the staggered island is hidden.

## Logo

The brand lockup is `assets/logo/logo.jpg`: a square, stacked mark with the words "MUDITA MEDTOUR" under it, on a cream background. Health and hospital sites (Mayo Clinic, Bumrungrad) keep the logo small at the start of the header and let the page heading carry the message; this site does the same.

- **Header:** first item in the sticky bar, linking home. `size-12` (48px), so the bar stays short. Rendered with `<Image>` from `astro:assets`, `densities={[1, 2]}`, `loading="eager"`.
- **Footer:** no logo. The footer is a slim copyright bar; see [Footer](#footer).
- Alt text is `site.name` ("Mudita Medtour"). The brand name is the same in every language, so it is not a translation key. Do not add a text wordmark next to the image; the link would be announced twice.
- Do not crop, recolor, stretch, or add effects to the logo. Keep it square (`size-*`).
- Do not place trust badges, ratings, or taglines next to the logo (marketplace pattern; see [principles.md](principles.md)).
- Do not use the logo as the hero. Page headings stay text.
- The same file supplies the favicon (32px PNG), the Apple touch icon (180px PNG), and the default `og:image` / `twitter:image` when a page passes no image. All are generated in `Seo.astro`.
- The cream background is part of the JPEG and shows as a soft tile on white and on `bg-secondary-50`. A transparent SVG would remove the tile; until then, use the file as given.

## Skip link

`MainLayout` renders a "Skip to content" link targeting `#main-content`. Every page keeps exactly one `<main id="main-content">`, provided by the layout.

## Breadcrumbs (when nesting exists)

Add breadcrumbs when a page sits two or more levels deep, for example Treatments, then Orthopedics, then Knee replacement.

- Render as `<nav aria-label="Breadcrumb">` with an ordered list, placed above the `h1`.
- The last item is the current page, not a link, with `aria-current="page"`.
- Build it as a shared component the first time it is needed (a top-layer change).

Article pages currently show a single "Articles" link above the title as a minimal breadcrumb.

## In-page contents

Long guides (roughly five or more `h2` sections) get an "On this page" list of jump links after the introduction. Each `h2` needs a stable `id`. Multi-page guides use a "Pages in this guide" list and a "Next" link at the bottom, following the NHS pattern.

## Footer

`src/components/layout/Footer.astro`.

A single slim `bg-primary-700` bar with white text. It does not repeat the logo or the main navigation; the sticky header carries both. No top margin on the footer: the page's own bottom padding is the gap above it (see [vertical rhythm](layout.md#vertical-rhythm)).

- **Copyright** at the inline start: `© {year} {site.name}` in `text-sm`.
- **Social links** at the inline end, behind a light `border-s` divider from `sm`: Line, Viber, Messenger, Facebook, in that order and no others. They come from `socialLinks` in `src/lib/site.ts`, which takes each `href` from `contactChannels`, so the footer and the [contact page](content.md#contact-page) always share the same URLs. Edit the details there, not in the component.
- Each social link is an icon-only `size-11` link with a translated `sr-only` name (`footer.*` in `src/i18n/ui.ts`) and an `aria-hidden` icon from `BrandIcon` (`src/components/common/BrandIcon.astro`, Simple Icons, CC0). The list has a translated `aria-label`.
- Viber is the exception: its icon is the `<summary>` of a `<details>` that opens a white `rounded-card shadow-card` list of numbers (`ViberNumbers`, shared with the contact page) above the icon, aligned to its inline end. A click outside or Escape closes it.
- Messenger and Facebook try the Facebook app first on phones and tablets, as on the [contact page](content.md#contact-page).
- Icons are white and turn gold (`hover:text-secondary`, 6.2:1 on primary) on hover. Accent is too close to primary to show on this bar, so the footer links override the focus outline color to white (`focus-visible:outline-white`); the outline itself stays.
- Below `sm`, the copyright sits on its own line and the icons move to the next line, aligned to the end.
- Will hold legal and trust links when they exist: medical disclaimer, editorial policy, privacy, accessibility statement, and contact details with a physical address. Keep them in the same bar style.
- Do not turn the footer into a second sitemap of every page.

## Language switcher

`src/components/layout/LanguageSwitcher.astro`, rendered by the header on every page. Languages and URLs are described in [languages.md](languages.md).

- Sits at the end of the sticky bar as a primary `rounded-full` capsule (`bg-primary-700`), outside the mobile menu, so it is always visible. From `lg` it mirrors the logo; below `lg` it sits beside the menu button.
- Both languages are always shown: "English" and "မြန်မာ", each named in itself and marked with `lang` and `hreflang`.
- Each entry is a link to the same page in that language, not a `Button`: it moves to another page.
- The current language has `aria-current="true"` and a white inner pill with `text-primary-700`. The other language is white text on the crimson track; its focus outline is white so it shows on the track.
- If the page has no translation, the link goes to that language's section index (for example the blog hub, an articles list, patient testimonials list, or news list). A post published in only one language uses this fallback. Section indexes for the blog hub and all three post types are included in that lookup.
- The group is a `<nav>` with a translated `aria-label` ("Language"). Links are at least 44px high.
