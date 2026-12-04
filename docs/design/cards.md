# Cards

Cards group a short summary and a link so visitors can scan a set of options. They belong on hub and listing pages, not inside articles.

## When to use

- Listing pages: articles, treatments, destinations, hospitals
- Hub sections on the home page (patient testimonials)
- The blog hub grid and featured story (`BlogView`)

## When not to use

- Inside long-form article content. Use headings, lists, and (later) callouts instead.
- For a single item. A heading and paragraph is enough.
- To make content look busier. If items have no destination, use a list.

## Anatomy

`src/components/common/ArticleCard.astro` is the shared post card (blog grid, type indexes, and the home patient testimonials band).

- Outer wrapper: `.post-card` (relative, full height). Owns the optional viewport entrance.
- Inner surface: `.post-card__motion` with `rounded-card border border-border bg-surface shadow-card`, full height (`h-full flex flex-col`). Owns hover and press transforms so they do not collide with entrance. No padding on this surface.
- Image when `image` is set: on top inside `.post-card__media` (`aspect-video`, `object-cover`, plain `<img>`, alt is the title). Missing images leave a text-only card.
- Type label: the section title for the post type (`articles.title`, `patient-testimonials.title`, or `news-and-updates.title`) in `text-sm font-medium text-ink-muted`.
- Optional date in `text-sm text-ink-muted` inside a `<time>` element.
- Heading: a real heading element at the correct level for the page (`headingLevel` prop), `text-xl`.
- The heading text is the only `<a>` (`.post-card__link`). Its accessible name is the title. A stretched `::after` covers the card so the whole surface is pressable; do not wrap the card in a second `<a>`.
- Description: one or two sentences, `text-ink-muted`.
- Type label, date, heading, and description sit in a `p-6` text block (`flex flex-1 flex-col`).

## Blog featured band

`src/views/BlogView.astro` keeps one blog-only layout: the newest News & Updates post as a full-width featured band. Same hit area and motion as `ArticleCard`. The grid below uses `ArticleCard` (`headingLevel="h3"`, `enter`).

- From `lg`, a two-column band (image beside text); below that, image on top. Type label, date, `h2` title link, description. The photo is the post's `image` path under `/images/posts/` as a plain `<img>`, 16:9, `object-cover`, inside `.post-card__media` (`overflow: hidden`). Skip the band when that locale has no news post.

## Links inside cards

The heading link is the only control. Stretch it over the card with `.post-card__link::after` (`position: absolute; inset: 0`) so clicks anywhere activate the title. Do not wrap the whole card in an `<a>`; that nests interactive content and muddies the accessible name. If a card needs a second action, add it as a separate, clearly labelled link (and raise its `z-index` above the stretch overlay).

Keyboard focus draws the global accent outline on the `.post-card` boundary via `:has(.post-card__link:focus-visible)`; the link itself suppresses a second outline. Title accent color and underline still appear on card hover and link focus.

## Interaction and motion

Shared styles live in `src/styles/global.css`. No animation library.

- **Hover** (only `(hover: hover) and (pointer: fine)`): the motion surface scales to about `0.985` and lifts about `2px`, ~300ms, `cubic-bezier(0.22, 1, 0.36, 1)`. Card images scale to about `1.04` over ~520ms ease-out, clipped by `.post-card__media`.
- **Press** (`:active`, including touch): scale to about `0.96` in ~100ms; release returns on the hover curve. Navigation is immediate; do not delay the click.
- **Entrance** (Resources indexes and the blog hub only): opacity `0`→`1` and translateY `16px`→`0` once when the card enters the viewport (~520ms). Stagger is 70ms within each Intersection Observer batch (`src/scripts/card-entrance.ts`). Opt in with `data-card-enter` / `ArticleCard` `enter`. The home testimonials marquee does not use entrance. Cards stay visible without JavaScript (`html.js` gates the initial hidden state).
- **Reduced motion:** no hover/press/image transforms; entrance is skipped (cards marked in immediately). The global reduced-motion rule still collapses transition durations.

## Contact channel rows

Contact channel rows (LINE, Viber, Messenger, Facebook in `ContactView`) reuse the same hover and press via `.pressable` in `global.css`. They stay `bg-surface` with `shadow-card`; the channel name turns accent on hover. They do not use `.post-card`, the stretched title link, featured-image zoom, or viewport entrance: each row is already one control with its own accessible name.

## Content limits

- Title: aim for under about 70 characters.
- Description: one or two sentences. Long descriptions belong on the destination page.
- Images on post pages and listing cards use the public upload path as a plain `<img>` (CMS files are not in `astro:assets`). Elsewhere prefer `<Image />` from `astro:assets`, a fixed aspect ratio, and meaningful `alt` text, or `alt=""` if decorative. Use real photography only; no stock images presented as real facilities or people.

## Grids

Cards sit in a list so screen readers announce the count:

```astro
<ul class="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
  <li>
    <ArticleCard post={post} enter headingLevel="h3" />
  </li>
</ul>
```

One column on mobile, two from `sm`, three from `lg`. Card text padding stays `p-6`; the grid gap is `gap-8` so the outside gap is larger than the inside padding. Do not exceed three columns for post cards.

## New card types

Treatment, destination, or hospital cards follow the same anatomy and grid. Creating one is a top-layer change: document it here and in the changelog.
