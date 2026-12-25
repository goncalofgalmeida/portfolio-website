/**
 * Site-wide settings: who you are, where to find you, and page copy.
 * Page content lives in src/data/ and blog posts in src/content/blog/.
 */

export const SITE = {
  title: 'Gonçalo Almeida',
  description:
    'Full-stack engineer at Pixelmatters, based in Guimarães, Portugal.',
  /** Default author on posts and in feeds. */
  author: 'Gonçalo Almeida',
  jobTitle: 'Full-Stack Engineer',
  /** Letter in the header badge. */
  monogram: 'G',
  /** Letters on generated share images. */
  ogMonogram: 'GA',
  lang: 'en',
  /** "Source" link in the footer; empty string hides it. */
  sourceUrl: 'https://github.com/goncalofgalmeida/portfolio-website',
}

export const LINKS = {
  github: 'https://github.com/goncalofgalmeida',
  linkedin: 'https://www.linkedin.com/in/goncalofgalmeida/',
}

/** Shown in the footer and as `sameAs` in structured data. */
export const SOCIALS = [
  { label: 'GitHub', href: LINKS.github },
  { label: 'LinkedIn', href: LINKS.linkedin },
]

export const NAV = [
  { label: 'About', href: '/about/' },
  { label: 'Career', href: '/career/' },
  { label: 'Blog', href: '/blog/' },
]

export const PAGES = {
  about: {
    title: 'About',
    description:
      'Full-stack engineer who came to software from marketing and project management.',
  },
  career: {
    title: 'Career',
    description: 'Where I have worked and studied. Open a row for the details.',
  },
  blog: {
    title: 'Blog',
    description: 'Notes on software, AI agents, and running a homelab.',
  },
}
