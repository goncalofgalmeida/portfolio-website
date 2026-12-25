import type { CareerEntry, CareerRole, Month } from '../data/career.ts'

const MONTHS = 'Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec'.split(' ')

/** The years a timeline covers: `to` is exclusive. */
export interface Years {
  from: number
  to: number
}

export function thisMonth(now = new Date()): Month {
  return now.toISOString().slice(0, 7) as Month
}

/** From the year of the first role to the end of the current year. */
export function careerYears(entries: CareerEntry[], now = thisMonth()): Years {
  const starts = entries.flatMap((entry) => entry.roles.map((r) => r.start))
  return {
    from: Number(starts.sort()[0].slice(0, 4)),
    to: Number(now.slice(0, 4)) + 1,
  }
}

/** Earliest start and latest end across an entry's roles. */
export function entrySpan(entry: CareerEntry): CareerRole {
  const first = entry.roles[entry.roles.length - 1]
  const last = entry.roles[0]
  return {
    title: entry.name,
    start: first.start,
    end: last.end,
    yearsOnly: entry.roles.some((role) => role.yearsOnly),
  }
}

/** Bar position as percentages of the timeline. An end month counts in full. */
export function barPosition(
  { start, end }: Pick<CareerRole, 'start' | 'end'>,
  years: Years,
  now = thisMonth(),
) {
  const total = (years.to - years.from) * 12
  const offset = (month: Month) => {
    const [year, m] = month.split('-').map(Number)
    return (year - years.from) * 12 + m - 1
  }
  const from = (offset(start) / total) * 100
  const to = ((offset(end ?? now) + 1) / total) * 100
  return { left: `${from.toFixed(2)}%`, width: `${(to - from).toFixed(2)}%` }
}

/** `Feb 2023 – Jan 2024`, or years alone when the months are not known. */
export function formatPeriod({ start, end, yearsOnly }: CareerRole): string {
  const show = (month: Month) => {
    const [year, m] = month.split('-')
    return yearsOnly ? year : `${MONTHS[Number(m) - 1]} ${year}`
  }
  return `${show(start)} – ${end ? show(end) : 'now'}`
}
