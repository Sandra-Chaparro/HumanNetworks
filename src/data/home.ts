import type { CallToAction, FocusArea, HeroWord, ImageData, VisitStep } from '../types';

/**
 * Copy and images for the home-page sections.
 * The experience cards live in `experiences.ts`, the FAQ in `faq.ts`.
 * A `\n` inside a title becomes a line break.
 */

export const hero = {
  /** Words of the display headline, separated by the animated slashes. */
  title: [{ text: 'Less screen.' }, { text: 'More human.', serif: true }] satisfies HeroWord[],
  description:
    'Human Networks is a community for people who want more genuine connection in their lives: real conversations, shared experiences and a place where being yourself is enough.',
  cta: { label: 'Join the Community', href: '/#join' } satisfies CallToAction,
  image: { src: '/images/hero-gathering.webp', alt: 'A group of people sitting together on blankets on a beach at dusk' } satisfies ImageData,
};

export const approach = {
  title: 'More Connected Than Ever.\nStill Longing to Belong.',
  intro:
    'Technology has made it easier than ever to reach one another, but not necessarily to know one another. Human Networks exists to bring people back to each other, and it rests on five simple principles.',
  /** Pillars are split in two columns: the first half left of the image, the rest on the right. */
  pillars: [
    { title: 'Authenticity', description: 'Come as you are. No highlight reel, no pretending to have it all figured out.' },
    { title: 'Belonging', description: 'Everyone deserves a place where they’re welcomed, accepted and included from the first hello.' },
    { title: 'Human Connection', description: 'Real conversations, shared experiences and friendships with room to grow.' },
    { title: 'Presence', description: 'Looking up from the screen to notice the people and moments right in front of us.' },
    { title: 'Emotional Well-being', description: 'Meaningful relationships that ease isolation and leave people feeling less alone.' },
  ],
  cta: { label: 'Read Our Story', href: '/about' } satisfies CallToAction,
  image: { src: '/images/two-stones.webp', alt: 'Two smooth stones resting one upon the other in warm evening light' } satisfies ImageData,
};

export const experiencesSection = {
  title: 'Ways We Come Together',
  intro:
    'Human Networks is built around experiences like these: simple, in person and made for real conversation. They are a starting point, and we want to shape them with the people who join us.',
  cta: { label: 'Suggest an Idea', href: '/contact' } satisfies CallToAction,
};

export const focus = {
  title: 'Being Here, Together',
  intro:
    'Presence is simple, and surprisingly easy to lose. These are the small habits we try to bring to every moment we share.',
  image: { src: '/images/by-the-sea.webp', alt: 'A woman sitting on the sand facing the sea, her back to the camera' } satisfies ImageData,
  /** Index of the area that is active on page load. */
  initial: 0,
  areas: [
    {
      title: 'Look Up',
      description: 'Put the phone away for a while. The most interesting thing in the room is usually the person beside you.',
      spot: 'Look up',
      x: '22%',
      y: '38%',
    },
    {
      title: 'Listen Fully',
      description: 'Listen to understand, not just to reply. Being truly heard is rarer than it should be, and it changes how we connect.',
      spot: 'Listen fully',
      x: '61%',
      y: '33%',
    },
    {
      title: 'Stay a While',
      description: 'Friendships are rarely built in a single evening. Coming back, again and again, is how strangers become familiar faces.',
      spot: 'Stay a while',
      x: '24%',
      y: '80%',
    },
    {
      title: 'Notice What’s Around You',
      description: 'Some children grow up so focused on a screen that they barely notice their surroundings. Being aware, of nature, of neighbors, of the people at the table, is something we can relearn and pass on together.',
      spot: 'Notice what’s around you',
      x: '84%',
      y: '62%',
    },
  ] satisfies FocusArea[],
};

export const whyJoin = {
  title: 'Why Join',
  intro:
    'A community is a group of people who agree to grow together. Most of us want the same simple things: to be known, to be welcomed, and to spend time with people who are glad we came.',
  cta: { label: 'Become Part of It', href: '/#join' } satisfies CallToAction,
  steps: [
    { title: 'No pressure to impress', description: 'Meet people without the weight of social expectations. Nobody here is keeping score.' },
    { title: 'Find your people', description: 'Somewhere out there is the friend whose energy matches yours. Seeing the same faces over time gives that friendship room to grow.' },
    { title: 'A genuine welcome', description: 'Whoever you are and wherever you are starting from, you’ll be welcomed and included.' },
    { title: 'Experiences worth sharing', description: 'Spend time on things that matter, alongside people who chose to be there too.' },
    { title: 'Conversations that lift', description: 'Go beyond small talk, and keep conversations positive. Complaining tends to pull us further down; growing together lifts us up.' },
    { title: 'A place to belong', description: 'Not an audience to perform for, but a community to be part of.' },
  ] satisfies VisitStep[],
};

export const visit = {
  title: 'Becoming Part of It',
  intro:
    'There’s no application and no perfect moment to start. If something here resonates with you, that’s enough.',
  cta: { label: 'Say Hello', href: '/contact' } satisfies CallToAction,
  steps: [
    { title: 'Reach out', description: 'Send us a short note. Tell us a little about yourself and what drew you to Human Networks.' },
    { title: 'Come as you are', description: 'There’s nothing to prepare and no one to be. Bring an open mind, and keep showing up: consistency is how friendships form.' },
    { title: 'Meet in person', description: 'As gatherings and experiences take shape, we’ll invite you to join them, face to face.' },
    { title: 'Help shape it', description: 'Share an idea, bring a friend or host something of your own. This community grows through its people.' },
  ] satisfies VisitStep[],
};

export const faqSection = {
  title: 'Questions, Answered',
  intro: 'A few honest answers about what Human Networks is, and what it isn’t. If your question isn’t here, just ask.',
  cta: { label: 'Ask Us Anything', href: '/contact' } satisfies CallToAction,
};

export const journalSection = {
  title: 'From the Journal',
  intro: 'Reflections on connection, presence and what it means to belong in a digital age.',
  cta: { label: 'Read All Articles', href: '/blog' } satisfies CallToAction,
};

export const newsletter = {
  title: 'Stay in Touch',
  intro:
    'Occasional notes from Human Networks: reflections, news and invitations as new experiences take shape. No noise, and you can unsubscribe anytime.',
  placeholder: 'Your email address',
  buttonLabel: 'Subscribe',
};

export const cta = {
  /** `{mark}` renders the small two-circle chip. */
  title: 'Life Is Meant to Be\nExperienced {mark} Together',
  intro: 'You don’t have to be anyone other than yourself. Come say hello, and let’s build something more human together.',
  button: { label: 'Join the Community', href: '/#join' } satisfies CallToAction,
  contactLabel: 'Write to us',
  image: { src: '/images/above-the-clouds.webp', alt: '' } satisfies ImageData,
  marquee: { before: 'Less screen.', emphasis: 'More human.' },
};
