import type { Interest } from '@terrazzo/portfolio'
import { LINKS, SITE } from '../config.ts'

export const IDENTITY = {
  eyebrow: 'Full-stack engineer',
  name: SITE.title,
  statement:
    'I came to software from marketing and project management, so I think about who a product is for before I build it.',
  primary: { label: 'See my career', href: '/career/' },
  secondary: { label: 'About me', href: '/about/' },
  location: { label: 'Based in Guimarães, Portugal', href: '/about/' },
  meta: [
    // { label: 'Now at', value: 'Pixelmatters' },
    // { label: 'Focus', value: 'Full-stack web' },
    // { label: 'Based', value: 'Guimarães, PT' },
  ],
}

export const NOW = {
  role: 'Full-stack engineer · Pixelmatters',
  learning: 'Go, through the Boot.dev backend developer path.',
  exploring: ['AI agents', 'Go',],
  updated: 'December 2026',
}

/** Names match brand icons in packages/ui/brands.ts; others get a monogram. */
export const STACK = [
  { name: 'TypeScript', useCases: ['Pixelmatters'] },
  { name: 'Ruby on Rails', useCases: ['Pixelmatters'] },
  { name: 'AngularJS', useCases: ['Pixelmatters'] },
  { name: 'Docker', useCases: ['Pixelmatters'] },
  { name: 'Kubernetes', useCases: ['Pixelmatters'] },
  { name: 'Python', useCases: ['Boot.dev backend path'] },
  { name: 'Go', useCases: ['Boot.dev backend path'] },
  { name: 'PostgreSQL', useCases: ['SQL databases'] },
]

/** The tile stays hidden while `tools` is empty. */
export const TOOLS: { title: string; description: string; tools: string[] } = {
  title: 'Current rotation',
  description: 'Apps I use every day.',
  tools: ['Claude', 'Raycast', 'Ghostty', 'Jira'],
}

export const LIFE = {
  title: 'Life outside work',
  interests: [
    { label: 'AI agents', icon: 'terminal' },
    { label: 'Football', icon: 'football' },
    { label: 'Hardware', icon: 'cpu' },
    { label: 'Homelab', icon: 'server' },
  ] satisfies Interest[],
  caption:
    'Playing football at a local club and finding ways to automate boring stuff.',
}

export const CONTACT = {
  href: LINKS.linkedin,
  external: true,
  heading: 'Want to work together?',
  subheading: 'Send me a message on LinkedIn.',
  action: 'Open LinkedIn',
}
