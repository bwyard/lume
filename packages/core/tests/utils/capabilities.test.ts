import { describe, it, expect } from 'vitest'
import { defaultCapabilities } from '../../src/index.js'

describe('defaultCapabilities', () => {
  it('control is present', () => {
    const caps = defaultCapabilities()
    expect(caps.control).toBeDefined()
  })

  it('control.brightness is false', () => {
    expect(defaultCapabilities().control.brightness).toBe(false)
  })

  it('control.intensity is false', () => {
    expect(defaultCapabilities().control.intensity).toBe(false)
  })

  it('control.scenes is an empty array', () => {
    expect(defaultCapabilities().control.scenes).toEqual([])
  })

  it('control.transports is an empty array', () => {
    expect(defaultCapabilities().control.transports).toEqual([])
  })

  it('control.supportedTransitions is false', () => {
    expect(defaultCapabilities().control.supportedTransitions).toBe(false)
  })

  it('control.layout is single by default', () => {
    expect(defaultCapabilities().control.layout).toEqual({ type: 'single' })
  })

  it('color is not present by default', () => {
    expect(defaultCapabilities().color).toBeUndefined()
  })

  it('movement is not present by default', () => {
    expect(defaultCapabilities().movement).toBeUndefined()
  })

  it('effects is not present by default', () => {
    expect(defaultCapabilities().effects).toBeUndefined()
  })

  it('spread override pattern works — can add rgb capability', () => {
    const caps = {
      ...defaultCapabilities(),
      color: {
        rgb:        true,
        rgbic:      false,
        colorTemp:  false,
        rgbw:       false,
        rgbwau:     false,
        colorWheel: false,
      },
    }
    expect(caps.color?.rgb).toBe(true)
    expect(caps.control.brightness).toBe(false)
  })
})
