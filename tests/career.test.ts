import assert from 'node:assert/strict'
import { test } from 'node:test'
import { barPosition, careerYears, formatPeriod } from '../src/lib/career.ts'
import type { CareerEntry } from '../src/data/career.ts'

const entries: CareerEntry[] = [
  {
    id: 'a',
    name: 'A',
    place: 'Porto',
    kind: 'work',
    roles: [{ title: 'Engineer', start: '2024-07' }],
  },
  {
    id: 'b',
    name: 'B',
    place: 'Porto',
    kind: 'study',
    roles: [{ title: 'Course', start: '2023-01', end: '2023-12' }],
  },
]

test('the timeline runs from the first year to the end of the current one', () => {
  assert.deepEqual(careerYears(entries, '2024-12'), { from: 2023, to: 2025 })
})

test('bars count the end month in full, and current roles run to now', () => {
  const years = { from: 2023, to: 2025 }
  assert.deepEqual(barPosition({ start: '2023-01', end: '2023-12' }, years), {
    left: '0.00%',
    width: '50.00%',
  })
  assert.deepEqual(barPosition({ start: '2024-07' }, years, '2024-12'), {
    left: '75.00%',
    width: '25.00%',
  })
})

test('periods show months only when they are known', () => {
  const role = { title: 'x', start: '2022-09', end: '2023-07' } as const
  assert.equal(formatPeriod(role), 'Sep 2022 – Jul 2023')
  assert.equal(formatPeriod({ ...role, yearsOnly: true }), '2022 – 2023')
  assert.equal(formatPeriod({ title: 'x', start: '2025-07' }), 'Jul 2025 – now')
})
