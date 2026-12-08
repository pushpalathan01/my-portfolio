import { projects } from '../../content/projects';

export interface NavItem {
  id: string;
  label: string;
}

/**
 * Top-bar section links, in page order (DESIGN.md §3, owner decision Q11). No About link.
 * Projects is listed only when the Projects section is shown (DESIGN.md §7).
 */
export const navItems: readonly NavItem[] = [
  ...(projects.length > 0 ? [{ id: 'projects', label: 'Projects' }] : []),
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
];
