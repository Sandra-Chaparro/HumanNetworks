import type { FooterColumn, NavigationItem } from '../types';

/**
 * Primary navigation. Home-page sections use `/#anchor` links so they also
 * work from inner pages such as /contact or /blog.
 */
export const primaryNav: NavigationItem[] = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Experiences', href: '/#experiences' },
  { label: 'Why Join', href: '/#why-join' },
  { label: 'Journal', href: '/blog' },
  { label: 'Contact', href: '/contact' },
];

/** Button on the right side of the header. Set to `undefined` to hide it. */
export const headerAction: { label: string; ariaLabel: string; href: string } | undefined = {
  label: 'Join Us',
  ariaLabel: 'Join the Human Networks community',
  href: '/#join',
};

export const footerColumns: FooterColumn[] = [
  {
    title: 'Human Networks',
    links: [
      { label: 'About Us', href: '/about' },
      { label: 'Our Principles', href: '/#approach' },
      { label: 'Experiences', href: '/#experiences' },
      { label: 'FAQ', href: '/#faq' },
    ],
  },
  {
    title: 'Get Involved',
    links: [
      { label: 'Why Join', href: '/#why-join' },
      { label: 'How to Join', href: '/#join' },
      { label: 'Journal', href: '/blog' },
      { label: 'Contact', href: '/contact' },
    ],
  },
];

/** Optional legal links. Only add pages that exist (e.g. /privacy). */
export const legalNav: NavigationItem[] = [];
