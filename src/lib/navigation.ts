import type { UiKey } from '../i18n/ui';

export interface NavLink {
  /** Key in the `ui` dictionary in `src/i18n/ui.ts`. */
  labelKey: UiKey;
  /** Unprefixed site path; localize it with `localizePath`. */
  href: string;
}

export interface NavGroup {
  /** Key in the `ui` dictionary in `src/i18n/ui.ts`. */
  labelKey: UiKey;
  /** Child links shown in the disclosure panel. */
  children: NavLink[];
}

export type NavItem = NavLink | NavGroup;

export function isNavGroup(item: NavItem): item is NavGroup {
  return 'children' in item;
}

/** Every unprefixed path that belongs to a top-level item (links and group children). */
export function getNavSectionPaths(items: NavItem[] = mainNavigation): string[] {
  return items.flatMap((item) =>
    isNavGroup(item) ? item.children.map((child) => child.href) : [item.href],
  );
}

export const mainNavigation: NavItem[] = [
  { labelKey: 'nav.home', href: '/' },
  {
    labelKey: 'nav.resources',
    children: [
      { labelKey: 'blog.title', href: '/blog/' },
      { labelKey: 'articles.title', href: '/articles/' },
      { labelKey: 'patient-testimonials.title', href: '/patient-testimonials/' },
      { labelKey: 'news-and-updates.title', href: '/news-and-updates/' },
    ],
  },
  { labelKey: 'nav.contact', href: '/contact/' },
];
