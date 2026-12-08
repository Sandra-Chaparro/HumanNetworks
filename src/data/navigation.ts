import type { FooterColumn, NavigationItem } from '../types';

/**
 * Primary navigation. Home-page sections use `/#anchor` links so they also
 * work from inner pages such as /contact or /blog.
 */
export const primaryNav: NavigationItem[] = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Our Approach', href: '/#how-we-grow' },
  { label: 'Ideas', href: '/#experiences' },
  { label: 'Journal', href: '/blog' },
  { label: 'Contact', href: '/contact' },
];

/** Button on the right side of the header. Set to `undefined` to hide it. */
export const headerAction: { label: string; ariaLabel: string; href: string } | undefined = {
  label: 'Get Involved',
  ariaLabel: 'Get involved and help shape Human Networks',
  href: '/#get-involved',
};

export const footerColumns: FooterColumn[] = [
  {
    title: 'Human Networks',
    links: [
      { label: 'About Us', href: '/about' },
      { label: 'Our Principles', href: '/#approach' },
      { label: 'Our Approach', href: '/#how-we-grow' },
      { label: 'FAQ', href: '/#faq' },
    ],
  },
  {
    title: 'Get Involved',
    links: [
      { label: 'Share Your Interests', href: '/contact' },
      { label: 'Ideas We’re Exploring', href: '/#experiences' },
      { label: 'Ways to Help', href: '/#get-involved' },
      { label: 'Journal', href: '/blog' },
    ],
  },
];

/** Optional legal links. Only add pages that exist (e.g. /privacy). */
export const legalNav: NavigationItem[] = [];
