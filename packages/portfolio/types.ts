import type { IconName } from '@terrazzo/ui'

export type Link = { label: string; href: string; external?: boolean }

export type Identity = {
  eyebrow: string
  name: string
  statement: string
  primary: Link
  secondary: Link
  location: Link
  meta: { label: string; value: string }[]
}

export type Now = {
  role: string
  learning: string
  exploring: string[]
  updated: string
}

export type StackItem = { name: string; useCases: string[] }

export type Interest = { label: string; icon: IconName }

export type Folder = { id: string; category: string; tools: string[] }
