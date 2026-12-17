/** Site-wide settings. */

export const site = {
  name: 'Eric Osborn',
  description: 'Eric Osborn, computer science student at ETH Zürich. Projects and writing.',
};

/** Set to true to publish /teaching and add it to the navigation. */
export const showTeaching = false;

export const nav = [
  { label: 'Projects', href: '/projects' },
  { label: 'Writing', href: '/writing' },
  ...(showTeaching ? [{ label: 'Teaching', href: '/teaching' }] : []),
  { label: 'About', href: '/about' },
];

export const links = [
  { label: 'GitHub', href: 'https://github.com/3r1c878' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/eric-osborn-555aa2305/' },
];
