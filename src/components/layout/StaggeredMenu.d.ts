import type { ReactNode } from 'react';

export interface StaggeredMenuItem {
  label: string;
  ariaLabel: string;
  link: string;
  /** Marks the link as the current page. */
  current?: boolean;
}

export interface StaggeredMenuSocialItem {
  label: string;
  link: string;
  /** Accessible name; include opens-in-new-tab wording when needed. */
  ariaLabel?: string;
}

export interface StaggeredMenuProps {
  position?: 'left' | 'right';
  colors?: string[];
  items?: StaggeredMenuItem[];
  socialItems?: StaggeredMenuSocialItem[];
  displaySocials?: boolean;
  displayItemNumbering?: boolean;
  className?: string;
  /** When set, shows a logo in the menu header. The site header does not pass one. */
  logoUrl?: string;
  menuButtonColor?: string;
  openMenuButtonColor?: string;
  accentColor?: string;
  changeMenuColorOnOpen?: boolean;
  isFixed?: boolean;
  closeOnClickAway?: boolean;
  menuLabel?: string;
  closeLabel?: string;
  socialsLabel?: string;
  onMenuOpen?: () => void;
  onMenuClose?: () => void;
}

declare const StaggeredMenu: (props: StaggeredMenuProps) => ReactNode;

export { StaggeredMenu };
export default StaggeredMenu;
