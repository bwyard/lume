import { bench, describe } from 'vitest'
import { hslToRgb, convertColor, toRgb, hsl, rgb } from '../../src/index.js'

const testHsl = hsl(180, 50, 50)
const testRgb = rgb(100, 150, 200)

describe('converter hot paths', () => {
  bench('hslToRgb direct', () => {
    hslToRgb.convert(testHsl)
  })

  bench('convertColor rgb→rgbw', () => {
    convertColor(testRgb, 'rgbw')
  })

  bench('convertColor hsl→rgb (direct)', () => {
    convertColor(testHsl, 'rgb')
  })

  bench('toRgb from hsl', () => {
    toRgb(testHsl)
  })
})
