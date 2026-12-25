import * as simpleIcons from 'simple-icons'

/**
 * Brand marks for the stack and tools tiles, by the name you use in your data.
 * They come from Simple Icons (https://simpleicons.org), CC0-1.0. Brand names
 * and logos remain trademarks of their owners.
 */
export interface Brand {
  /** Left out for near-black marks, which would vanish in dark mode. */
  hex?: string
  path: string
}

/** Names that differ from the title on simpleicons.org. */
const ALIASES: Record<string, string> = { angularjs: 'angular' }

const icons = new Map(
  Object.values(simpleIcons).map((icon) => [icon.title.toLowerCase(), icon]),
)

const isNearBlack = (hex: string) =>
  [0, 2, 4].every((i) => parseInt(hex.slice(i, i + 2), 16) < 0x40)

/** Finds a brand by its Simple Icons title, ignoring case. */
export function findBrand(name: string): Brand | undefined {
  const key = name.trim().toLowerCase()
  const icon = icons.get(ALIASES[key] ?? key)
  if (!icon) return undefined
  return {
    path: icon.path,
    ...(!isNearBlack(icon.hex) && { hex: `#${icon.hex}` }),
  }
}
