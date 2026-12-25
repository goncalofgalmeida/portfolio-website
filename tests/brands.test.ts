import assert from 'node:assert/strict'
import { test } from 'node:test'
import { findBrand } from '../packages/ui/brands.ts'

test('finds brands by name, ignoring case', () => {
  assert.equal(findBrand('Claude')?.hex, '#D97757')
  assert.deepEqual(findBrand('claude'), findBrand('Claude'))
  assert.ok(findBrand('AngularJS'))
  assert.equal(findBrand('No such app'), undefined)
})

test('near-black brands follow the text colour', () => {
  assert.ok(findBrand('Notion')?.path)
  assert.equal(findBrand('Notion')?.hex, undefined)
})
