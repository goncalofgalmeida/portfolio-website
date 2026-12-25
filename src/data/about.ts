import type { Folder } from '@terrazzo/portfolio'

export const INTRO = {
  greeting: "Hey, I'm Gonçalo!",
  /** Placeholder drawing; replace public/portrait.svg with a photo. */
  portrait: '/portrait.svg',
  portraitAlt: 'Placeholder for a portrait of Gonçalo Almeida',
  paragraphs: [
    "I'm a full-stack engineer at Pixelmatters, based in Guimarães, Portugal.",
    'I took an unusual route here. I studied marketing at ESCE-IPVC, managed small and medium IT projects at Bloomidea, and set up VAR screens for Champions League and Europa League matches. Then I learned to program with The Odin Project and at 42 Porto.',
    "Right now I'm learning Go and experimenting with AI agents. Outside work, I play football with friends and look after my homelab.",
  ],
}

export const FOLDERS: Folder[] = [
  { id: '01', category: 'web', tools: ['angularjs', 'rails', 'node'] },
  {
    id: '02',
    category: 'languages',
    tools: ['typescript', 'python', 'go', 'c'],
  },
  { id: '03', category: 'data', tools: ['postgresql', 'mongodb'] },
  {
    id: '04',
    category: 'systems',
    tools: ['docker', 'kubernetes', 'linux', 'aws'],
  },
]
