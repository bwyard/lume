import { bench, describe } from 'vitest'
import { mergeLightState, rgb } from '../../src/index.js'

const baseState   = { color: rgb(255, 0, 0), brightness: 80, on: true }
const partialOver = { brightness: 50, on: false }

describe('utils hot paths', () => {
  bench('mergeLightState', () => {
    mergeLightState(baseState, partialOver)
  })
})
