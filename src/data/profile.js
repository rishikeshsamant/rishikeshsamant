/**
 * Profile, Navigation & About Page Data
 * -------------------------------------
 * Drop Home photos in:   public/assets/home/
 * Drop About photos in:  public/assets/about/
 */

import {getAboutAsset, getHomeAsset, SHARED_ICONS} from './assets.js';

export const NAV_ITEMS = [
  {route: 'about', label: 'About Me'},
  {route: 'projects', label: 'Projects'},
  {route: 'code-garage', label: 'Code Garage'},
  {route: 'my-diary', label: 'My Diary'},
  {route: 'notes', label: 'Notes'},
];

export const PROFILE = {
  name: 'Rishikesh Samant',
  role: 'Student',
  greeting: 'Hi!',
  heroImage: getHomeAsset('profile.jpg'),
  heroIntro:
    "I'm a sophomore CSE student, currently honing my dev skills. When I'm not coding, you'll find me exploring new places, traveling, or getting lost in music. Want to know more about me? Just hit the button below!",
  aboutHeadline: 'I AM DEVELOPER',
  aboutSubheadline: 'or trying to be a better one!',
  aboutLead:
    'What I am is in progress to become a developer, with a vision to transform an idea into a working product or reality. What matters more is the satisfaction of working on it.',
  aboutBio:
    'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam.',
  aboutStarsImage: getAboutAsset('stars.jpg'),
  aboutMountainImage: getAboutAsset('mountain.jpg'),
  skills: {
    languages: 'Lorem ipsum dolor sit amet',
    frameworks: 'Lorem ipsum dolor sit',
    tools: 'Lorem ipsum',
  },
  quoteLeft:
    'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna.',
  photoNotes: [
    'Lorem ipsum dolor sit amet',
    'Lorem ipsum dolor sit amet',
    'Lorem ipsum dolor sit amet',
  ],
  currentlyLearning:
    'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna.',
  reflection:
    'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam.',
  closingNote: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
};

export const SOCIAL_LINKS = [
  {
    name: 'GitHub',
    url: 'https://github.com/rishikeshsamant',
    icon: SHARED_ICONS.github,
    handle: '@rishikeshsamant',
  },
  {
    name: 'LinkedIn',
    url: 'https://www.linkedin.com/in/rishikeshsamant',
    icon: SHARED_ICONS.linkedin,
    handle: 'in/rishikeshsamant',
  },
  {
    name: 'X (Twitter)',
    url: 'https://x.com/callmerishikesh',
    icon: SHARED_ICONS.twitter,
    handle: '@callmerishikesh',
  },
];
