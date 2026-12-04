# Buttons

Buttons start actions. Links move between pages. Keeping that distinction makes it obvious what will happen when someone presses something.

## Button or link

Use **`Button`** (`src/components/ui/Button.astro`) to:

- Submit or start a task (send an inquiry, request a call, open a form)
- Toggle interface state (open a menu, expand a panel)

Use a **text link** to:

- Go from one content page to another ("Read articles", "View all", "Next: Recovery")
- Link to external sites, documents, or verification sources

`Button` accepts `href` and renders an `<a>` for the rare case where a link must look like the page's main action, such as the single entry point into an inquiry flow. Do not use it for ordinary content navigation.

The site's current main action is "Read articles" (`home.readArticles`), shown as a `gold` `lg` button in the home hero (with a decorative trailing arrow that is `aria-hidden`) linking to the articles index. The sticky header has no action button; language switching uses the pill in [navigation.md](navigation.md#language-switcher). On the home page only, the how-it-works table also uses a primary `Button href` for "Read patient testimonials" (`home.steps.testimonials`) linking to the testimonials index. When an inquiry flow exists, that becomes the main action and these buttons change with it.

## Variants

| Variant     | Appearance                                                                            | Use                                                      |
| ----------- | ------------------------------------------------------------------------------------- | -------------------------------------------------------- |
| `primary`   | `rounded-control`, `bg-primary-700`, white text, `hover:bg-accent`                    | The single main action in a view (forms, inquiry)        |
| `secondary` | `rounded-control`, `bg-surface`, `border-border`, `text-ink`, `hover:bg-surface-muted` | Alternative or less important actions                    |
| `gold`      | `rounded-full`, `bg-secondary`, `text-ink`, `hover:bg-secondary-600`                  | The home hero "Read articles" action only                |

The outlined secondary button stays neutral. The gold variant is the one place brand gold is used as a button fill; it always sits behind `ink` so contrast passes (see [color.md](color.md)). Do not use gold for other actions.

Sizes: `md` (default) and `lg` (hero or page-level action only).

Do not add variants or one-off button styles in pages. A new variant (for example a warning button) is a top-layer change.

## Rules

- At most one `primary` button per view. The home hero may also show its gold "Read articles" button; that is a separate variant leading to a different section.
- Button labels start with a verb and say what happens: "Send inquiry", not "Submit" or "Go".
- Keep labels short; they must not wrap on a 320px screen.
- On small screens, stack buttons vertically and full width (`flex-col sm:flex-row`) when more than one share a row.
- The hit area is at least 44 × 44px. `size="md"` with surrounding spacing meets this; icon-only buttons use `size-11`.
- Icon-only buttons need an accessible name (`<span class="sr-only">`).
- `<button>` defaults to `type="button"`; set `type="submit"` explicitly in forms.

## States

`Button` already handles hover, the global `:focus-visible` ring, and `disabled` (reduced opacity, no pointer events). Do not remove the focus outline. Prefer explaining why an action is unavailable over disabling a button with no message.
