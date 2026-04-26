import { describe, it, expect } from 'vitest'
import * as fc from 'fast-check'
import { ok, err, allResults, mapResult, isErr, isOk } from '../../src/index.js'

describe('property: allResults', () => {
  it('any Err in the array produces an Err output', () => {
    fc.assert(fc.property(
      fc.array(fc.boolean()),
      (hasErr) => {
        const results = hasErr.map(isError => isError ? err('e') : ok(1))
        const result = allResults(results)
        const anyErr = hasErr.some(Boolean)
        return anyErr ? isErr(result) : isOk(result)
      }
    ))
  })

  it('all Ok produces Ok with all values', () => {
    fc.assert(fc.property(
      fc.array(fc.integer()),
      (values) => {
        const results = values.map(ok)
        const result = allResults(results)
        return isOk(result) && result.value.length === values.length
      }
    ))
  })
})

describe('property: mapResult', () => {
  it('mapResult preserves Err unchanged', () => {
    fc.assert(fc.property(
      fc.string(),
      (errorMsg) => {
        const result = mapResult(err(errorMsg), (x: number) => x + 1)
        return isErr(result) && result.error === errorMsg
      }
    ))
  })

  it('mapResult transforms Ok value', () => {
    fc.assert(fc.property(
      fc.integer(),
      (value) => {
        const result = mapResult(ok(value), x => x * 2)
        return isOk(result) && result.value === value * 2
      }
    ))
  })
})
