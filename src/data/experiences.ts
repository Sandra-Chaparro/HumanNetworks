import type { Experience } from '../types';

/**
 * Ideas Human Networks is exploring during its Discover stage. These are
 * possibilities, not programs: none of them is running yet. Only describe
 * one as available (and add dates, places or sign-up links) once it is
 * actually planned. Each card invites visitors to share their interest.
 */
export const experiences: Experience[] = [
  {
    title: 'Conversation Circles',
    description: 'Small, relaxed groups built around a good question, where people can talk honestly and be really listened to.',
    image: { src: '/images/stones-by-water.webp', alt: 'Smooth stones stacked beside calm water under a soft evening sky' },
    tag: 'Idea',
    format: 'Small groups',
    mood: 'Unhurried',
    href: '/contact',
  },
  {
    title: 'Shared Hobbies',
    description: 'Crafts, cooking, games, music or making things by hand: interests that are more fun with other people.',
    image: { src: '/images/making-together.webp', alt: 'Two children leaning over a notebook, drawing together' },
    tag: 'Idea',
    format: 'Interest groups',
    mood: 'Hands-on',
    href: '/contact',
  },
  {
    title: 'Time Outdoors',
    description: 'Walks, parks and trails, where conversation comes easily and there’s plenty to notice along the way.',
    image: { src: '/images/time-outdoors.webp', alt: 'Two adults and two children hiking together along a tree-lined forest trail' },
    tag: 'Idea',
    format: 'Outdoors',
    mood: 'Easygoing',
    href: '/contact',
  },
  {
    title: 'Family-Friendly Activities',
    description: 'Simple, active time together for parents, children and anyone who enjoys being around all ages.',
    image: { src: '/images/playdates.webp', alt: 'A group of children laughing as they run under a rainbow play parachute on the grass' },
    tag: 'Idea',
    format: 'All ages',
    mood: 'Playful',
    href: '/contact',
  },
  {
    title: 'Learning & Culture',
    description: 'Exploring something new side by side: a skill, a tradition, a cuisine or a corner of local history.',
    image: { src: '/images/homeschool-meetup.webp', alt: 'Two smiling boys at a desk with books, crayons and a globe' },
    tag: 'Idea',
    format: 'All ages',
    mood: 'Curious',
    href: '/contact',
  },
  {
    title: 'Community Gatherings',
    description: 'Open, low-pressure get-togethers where neighbors can meet and new faces can become familiar ones.',
    image: { src: '/images/hands-together.webp', alt: 'Adults’ and children’s hands joined in a circle over the grass' },
    tag: 'Idea',
    format: 'In person',
    mood: 'All welcome',
    href: '/contact',
  },
];
