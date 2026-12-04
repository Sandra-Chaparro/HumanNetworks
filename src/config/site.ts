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
    'Human Networks is a community restoring genuine human connection in a digital world, through real conversations, shared experiences and a place to belong.',
  footerAbout:
    'A community built around genuine human connection. A place to belong, not to perform.',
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
    ogImageAlt: 'A group of people sitting together on blankets on a beach at dusk',
    twitterHandle: '',
    themeColor: '#F5F4F1',
  },

  copyright: 'Human Networks. All rights reserved.',
};
