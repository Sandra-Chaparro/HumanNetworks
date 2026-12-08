import type { CallToAction, FocusArea, HeroWord, ImageData, VisitStep } from '../types';

/**
 * Copy and images for the home-page sections.
 * The idea cards live in `experiences.ts`, the FAQ in `faq.ts`.
 * A `\n` inside a title becomes a line break.
 *
 * Human Networks is in its Discover stage: listening before building.
 * Don't describe activities as running until they actually are.
 */

export const hero = {
  /** Words of the display headline, separated by the animated slashes. */
  title: [{ text: 'Less screen.' }, { text: 'More human.', serif: true }] satisfies HeroWord[],
  description:
    'Human Networks is a local community-building initiative for people who value real connection. We’re starting by listening: what you enjoy, what feels missing around you, and what would bring people together.',
  cta: { label: 'Help Shape Our Community', href: '/#get-involved' } satisfies CallToAction,
  image: { src: '/images/hero-together.webp', alt: 'A small group of friends sitting together on a hilltop, talking as the sun sets over a lake' } satisfies ImageData,
};

export const approach = {
  title: 'Easy to Reach.\nHarder to Truly Know.',
  intro:
    'Digital tools make it simple to stay in touch, and that matters. But feeling seen, heard and accepted still happens mostly in person, among people who know us. Six principles guide everything Human Networks does.',
  /** Pillars are split in two columns: the first half left of the image, the rest on the right. */
  pillars: [
    { title: 'Authenticity', description: 'Come as you are. No highlight reel, no pretending to have it all figured out.' },
    { title: 'Belonging', description: 'Everyone deserves to feel welcomed and included, from the first hello.' },
    { title: 'Human Connection', description: 'Real conversations, shared experiences and friendships with room to grow.' },
    { title: 'Presence', description: 'Making room for the people and moments in front of us, alongside our digital lives.' },
    { title: 'Emotional Well-being', description: 'Meaningful relationships can support a sense of belonging and help people feel less alone.' },
    { title: 'Co-creation', description: 'Building with the community, not just for it. What people tell us shapes what comes next.' },
  ],
  cta: { label: 'Read Our Story', href: '/about' } satisfies CallToAction,
  image: { src: '/images/two-stones.webp', alt: 'Two smooth stones resting one upon the other in warm evening light' } satisfies ImageData,
};

/** The three stages. Discover is where Human Networks is today. */
export const stages = {
  title: 'Listen First, Then Build',
  intro:
    'Human Networks is growing in three stages. Right now we’re in the first one: getting to know the people around us before deciding what to create.',
  cta: { label: 'Share Your Interests', href: '/contact' } satisfies CallToAction,
  steps: [
    {
      title: 'Discover · Where we are now',
      description:
        'Listening to local people: their interests and hobbies, what they feel is missing nearby, and what makes it hard to meet others or join something new.',
    },
    {
      title: 'Connect · Next',
      description:
        'Finding the interests people share, encouraging conversations and trying small, low-pressure ways for people to meet.',
    },
    {
      title: 'Build Together · Later',
      description:
        'Creating activities and experiences based on what the community has asked for, and shaping them together as they grow.',
    },
  ] satisfies VisitStep[],
};

export const experiencesSection = {
  title: 'Ideas We’re Exploring',
  intro:
    'These are possibilities, not a schedule. Nothing here is running yet. Tell us which ones you’d genuinely take part in, or what we’ve missed.',
  cta: { label: 'Suggest an Idea', href: '/contact' } satisfies CallToAction,
};

export const focus = {
  title: 'Being Here, Together',
  intro:
    'Presence is simple, and easy to lose. These are the habits we hope will shape every conversation and experience Human Networks becomes part of.',
  image: { src: '/images/conversation.webp', alt: 'A group of women sitting together on a sofa, smiling as they talk' } satisfies ImageData,
  /** Index of the area that is active on page load. */
  initial: 0,
  areas: [
    {
      title: 'Look Up',
      description: 'Put the phone away for a while. The most interesting thing in the room is often the person beside you.',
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
      description: 'It’s easy, for children and adults alike, to become so focused on a screen that we stop noticing our surroundings. Paying attention to nature, neighbors and the people at the table is something we can practice together.',
      spot: 'Notice what’s around you',
      x: '84%',
      y: '62%',
    },
  ] satisfies FocusArea[],
};

export const getInvolved = {
  title: 'Get Involved',
  intro:
    'Human Networks will be shaped by the people who take part. Right now, the most helpful thing you can do is tell us a little about yourself.',
  cta: { label: 'Join the Conversation', href: '/contact' } satisfies CallToAction,
  steps: [
    { title: 'Share your interests', description: 'Tell us what you enjoy, the hobbies you have and the things you’d love to do with other people.' },
    { title: 'Tell us what’s missing', description: 'What do you wish there were more of where you live? What makes it hard to meet people or try something new?' },
    { title: 'Suggest an idea', description: 'An activity, a conversation topic, a place worth exploring together. Small ideas are welcome.' },
    { title: 'Stay connected', description: 'Follow along as we learn. We’ll share what we’re hearing and invite you in as the first experiences take shape.' },
  ] satisfies VisitStep[],
};

export const faqSection = {
  title: 'Questions, Answered',
  intro: 'A few honest answers about what Human Networks is, where it stands today and what it isn’t. If your question isn’t here, just ask.',
  cta: { label: 'Ask a Question', href: '/contact' } satisfies CallToAction,
};

export const journalSection = {
  title: 'From the Journal',
  intro: 'Reflections on belonging, presence and making room for real life alongside digital life.',
  cta: { label: 'Read All Articles', href: '/blog' } satisfies CallToAction,
};

export const newsletter = {
  title: 'Follow Our Journey',
  intro:
    'Occasional updates as Human Networks grows: what we’re learning, questions we’re exploring and the first invitations once activities take shape. No noise, and you can unsubscribe anytime.',
  placeholder: 'Your email address',
  buttonLabel: 'Stay Connected',
};

export const cta = {
  /** `{mark}` renders the small two-circle chip. */
  title: 'Life Is Meant to Be\nExperienced {mark} Together',
  intro: 'Human Networks is just beginning, and what it becomes depends on the people who speak up. Tell us what you enjoy and what you’d like to see.',
  button: { label: 'Tell Us What You’d Like to See', href: '/contact' } satisfies CallToAction,
  contactLabel: 'Write to us',
  image: { src: '/images/above-the-clouds.webp', alt: '' } satisfies ImageData,
  /**
   * Phrases scrolling along the bottom of the closing section.
   * `emphasis` renders in the brand orange, slanted.
   */
  marquee: [
    { before: 'Less screen.', emphasis: 'More human.' },
    { before: 'Real people.', emphasis: 'Real connections.' },
    { before: 'Listen first,', emphasis: 'then build.' },
    { before: 'Share', emphasis: 'your interests.' },
    { before: 'Discover what', emphasis: 'brings us together.' },
    { before: 'A place to belong,', emphasis: 'not to perform.' },
    { before: 'Every age.', emphasis: 'Every background.' },
    { before: 'Help shape', emphasis: 'your community.' },
    { before: 'Come', emphasis: 'as you are.' },
    { before: 'Find', emphasis: 'your people.' },
    { before: 'Built', emphasis: 'together.' },
  ],
};
