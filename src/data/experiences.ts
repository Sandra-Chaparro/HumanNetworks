import type { Experience } from '../types';

/**
 * The kinds of experiences Human Networks is built around. These describe
 * formats and intentions, not scheduled events — add dates, places and
 * sign-up links only once something is actually planned.
 */
export const experiences: Experience[] = [
  {
    title: 'Open Gatherings',
    description: 'Relaxed, in-person get-togethers where anyone can walk in, meet new people and feel part of the room.',
    image: { src: '/images/gathering.webp', alt: 'A group of people sitting together on blankets on a beach at dusk' },
    tag: 'Gatherings',
    format: 'In person',
    mood: 'All welcome',
    href: '/#join',
  },
  {
    title: 'Conversation Circles',
    description: 'Small groups and thoughtful questions that make room for the conversations we rarely get to have.',
    image: { src: '/images/tea-and-book.webp', alt: 'A cup of tea and an open book resting on a soft white blanket' },
    tag: 'Conversation',
    format: 'Small groups',
    mood: 'Unhurried',
    href: '/#join',
  },
  {
    title: 'Screen-Free Evenings',
    description: 'Time set aside to put the phone away and enjoy the people and the moment in front of you.',
    image: { src: '/images/stones-by-water.webp', alt: 'Smooth stones stacked beside calm water under a soft evening sky' },
    tag: 'Presence',
    format: 'Phones away',
    mood: 'Calm',
    href: '/#join',
  },
  {
    title: 'Time Outdoors',
    description: 'Walks, hikes and days outside together, where conversation tends to come easily side by side.',
    image: { src: '/images/above-the-clouds.webp', alt: 'A person resting on a hilltop above a sea of clouds' },
    tag: 'Shared experiences',
    format: 'Outdoors',
    mood: 'Easygoing',
    href: '/#join',
  },
  {
    title: 'Moving Together',
    description: 'Active outings for people who connect best on the move. Effort shared is a surprisingly good way to bond.',
    image: { src: '/images/sunrise-run.webp', alt: 'A runner silhouetted against a golden sunrise' },
    tag: 'Shared experiences',
    format: 'Outdoors',
    mood: 'Energizing',
    href: '/#join',
  },
  {
    title: 'Made by Hand',
    description: 'Cooking, crafting, building, mending: making something unique with our own hands, rather than another thing from a factory. Ideas proposed and hosted by members.',
    image: { src: '/images/canyon-view.webp', alt: 'A person sitting quietly on a red rock ledge looking out over a canyon' },
    tag: 'Led by members',
    format: 'Your idea',
    mood: 'Open',
    href: '/contact',
  },
];
