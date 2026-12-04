# Typography

Typography carries most of the design. The goal is comfortable long-form reading on a phone and a clear, scannable hierarchy on every page.

## Font

- **Serif (headings and row labels):** Source Serif 4 Latin weights 400 and 600, self-hosted via `@fontsource/source-serif-4/latin-400.css` and `latin-600.css`, exposed as `--font-serif` (`font-serif`). The `base` layer applies it to `h1`–`h4` and `th[scope="row"]`. A row label that is not a row header uses the shared `.row-label` class (`font-serif font-semibold`). Do not set `font-serif` on individual pages when the element is already a heading or a row header.
- **Sans (body and interface):** the system sans stack in `--font-sans` (`font-sans`), already on `body`. Use it for paragraphs, leads, card descriptions, navigation, buttons, footer, dates, and other metadata. A licensed brand typeface may replace it later by changing `--font-sans` only.
- Self-host any web font, subset it, and use `font-display: swap`. Do not load fonts from third-party CDNs.
- **Myanmar:** `--font-sans` ends with Noto Sans Myanmar (`@fontsource/noto-sans-myanmar`, Myanmar subset only, weights 400, 500, 600). `--font-serif` ends with Noto Serif Myanmar (`@fontsource/noto-serif-myanmar`, Myanmar subset only, weights 400, 600). Both are imported at the top of `global.css`. Latin text keeps the system or Source Serif face; the browser downloads the Myanmar fonts only for pages with Burmese text. A brand typeface that replaces either stack must keep a Myanmar fallback.

## Scale

Headings are styled once in the `base` layer of `global.css`. Use the HTML element and let the base style apply; do not restyle headings per page.

| Element     | Classes (from `global.css` or the home hero)                         | Use                                         |
| ----------- | -------------------------------------------------------------------- | ------------------------------------------- |
| `h1`        | `font-serif text-3xl sm:text-4xl lg:text-5xl leading-tight`          | Page title, once per page                   |
| Home hero   | `font-serif text-5xl sm:text-6xl lg:text-7xl font-normal` (title and slogan) | Home only; overrides the base `h1` scale |
| Post hero   | Same base `h1` scale, `text-white` on `bg-primary-700` | Post title in the burgundy band; do not invent a new size |
| `h2`        | `font-serif text-2xl sm:text-3xl leading-snug`                       | Main sections                               |
| `h3`        | `font-serif text-xl leading-snug`                                    | Subsections and card titles                 |
| Row label   | `font-serif font-semibold` (via `th[scope="row"]` or `.row-label`)   | Short name of a row, not the sentence beside it |
| Lead        | `text-lg`                                                            | One summary paragraph under the `h1`        |
| Body        | `text-base`, `sm:text-lg` inside `.prose-content`                    | Running text                                |
| Small       | `text-sm`                                                            | Dates, metadata, footer                     |

Do not add new sizes outside the home hero. If a new size seems necessary elsewhere, it is a top-layer change (see [README.md](README.md)).

Body text never goes below `text-base` (16px). `text-sm` is for metadata only, never for paragraphs of content.

## Headings

- Exactly one `h1` per page.
- On Myanmar pages (`:lang(my)` in the `base` layer), headings use `leading-normal` and `tracking-normal`. Burmese stacks vowels and medials above and below the line, and the tight English leading and negative tracking clip them. Do not override heading leading on Myanmar pages.
- Follow heading levels in order; never skip a level to get a smaller size.
- Headings describe the section ("Recovery after surgery"), not a teaser ("What's next?").
- Card titles inside a section use the next level down. `ArticleCard` takes a `headingLevel` prop for this.

## Reading width and alignment

- Long text sits in `Container width="reading"` (`max-w-reading`, 46rem, about 70–80 characters per line).
- Summary paragraphs outside the reading container use `max-w-2xl`.
- Left-align text. Do not justify or center paragraphs. Centering is acceptable only for very short labels.

## Links

- Links inside prose are underlined (`.prose-content a`). Do not remove underlines from links in running text.
- Standalone links (for example "View all") use `text-primary-700 hover:text-accent font-medium`.
- Link text describes the destination. Avoid "click here" and "read more" without context.
- Do not include the final full stop in link text.

## Emphasis

Use bold sparingly for key terms. Avoid italics for emphasis and never underline non-links. Do not italicize Myanmar text: a slanted face clips stacked vowels and medials.

## Article bodies

Rendered Markdown uses the `.prose-content` class, which sets body size, paragraph spacing, list styles, links, and blockquotes. Add new Markdown element styles there, not in individual pages. Article `h2`/`h3` are serif from the base heading rule; running text stays sans.

Heading margins follow the [vertical rhythm](layout.md#vertical-rhythm): paragraphs `mt-5`, `h3` `mt-8 sm:mt-10`, `h2` `mt-12 sm:mt-16`. A section heading sits closer to the text it introduces than to the previous section.
