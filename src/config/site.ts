import type { SiteConfig } from '../types';

/**
 * Central site configuration for Human Networks.
 *
 * Contact details, social links and form endpoints still need real values
 * before launch — see the TODO notes below. Anything left empty is hidden
 * from the site automatically.
 *
 * The production URL is set in `astro.config.mjs` (or the SITE_URL env var).
 */
export const site: SiteConfig = {
  name: 'Human Networks',
  logoText: 'human networks',
  tagline: 'Less screen. More human.',
  description:
    'Human Networks is a local community-building initiative that listens to people, discovers shared interests and creates opportunities for genuine human connection.',
  footerAbout:
    'A community-building initiative listening to local people and discovering what brings us together. A place to belong, not to perform.',
  lang: 'en',
  locale: 'en_US',

  // Keeps contact details out of structured data until real ones are in place.
  // Set to `false` once the email below is real.
  isDemo: true,

  contact: {
    // TODO: replace with the real Human Networks inbox.
    email: 'contact@example.com',
    // Optional. Leave empty to hide the phone number everywhere.
    phone: '',
    phoneHref: '',
    // Optional. Leave `street` empty to hide the address and map card.
    address: {
      street: '',
      locality: '',
      region: '',
      postalCode: '',
      country: '',
    },
  },

  // Optional. Leave empty to hide opening hours (e.g. until there is a regular space).
  hours: [],

  // TODO: add real profile URLs, e.g.
  // { label: 'Instagram', href: 'https://www.instagram.com/your-handle/', icon: 'camera' },
  socials: [],

  bookingUrl: '/contact',

  forms: {
    // e.g. 'https://formspree.io/f/your-form-id' — see README › Contact form.
    contactAction: '',
    newsletterAction: '',
  },

  seo: {
    defaultTitle: 'Human Networks | Less Screen. More Human.',
    titleSeparator: '|',
    ogImage: '/og-default.jpg',
    ogImageAlt: 'A small group of friends sitting together on a hilltop, talking as the sun sets over a lake',
    twitterHandle: '',
    themeColor: '#F5F4F1',
  },

  copyright: 'Human Networks. All rights reserved.',

  // Credit shown in the footer's bottom row. Remove to hide it.
  poweredBy: { label: 'SWITECHAI', href: 'https://www.switechai.com/' },
};
