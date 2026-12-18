/** Site-wide settings. */

export const site = {
  name: 'Eric Osborn',
  description: 'Eric Osborn, computer science student at ETH Zürich, and his projects.',
};

/** Set to true to publish /teaching and add it to the navigation. */
export const showTeaching = false;

/** Set to true to publish /writing and its articles, and show them on the home page. */
export const showWriting = false;

export const nav = [
  { label: 'Projects', href: '/projects' },
  ...(showWriting ? [{ label: 'Writing', href: '/writing' }] : []),
  ...(showTeaching ? [{ label: 'Teaching', href: '/teaching' }] : []),
  { label: 'About', href: '/about' },
];

export const links = [
  { label: 'GitHub', href: 'https://github.com/3r1c878' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/eric-osborn-555aa2305/' },
];
