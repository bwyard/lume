import { describe, it, expect } from 'vitest'
import {
  createTestDevice,
  createTestLightState,
  createMusicalTick,
  createClockTick,
  createTestRoom,
  createTestGroup,
  createTestCue,
  createTestCueList,
  createTestShow,
  createTestFixtureProfile,
} from '../../src/testing/index.js'

describe('createTestDevice', () => {
  it('produces a valid Device', () => {
    const device = createTestDevice()
    expect(device.id).toBeDefined()
    expect(device.name).toBeDefined()
    expect(device.model).toBeDefined()
    expect(device.capabilities).toBeDefined()
    expect(device.preferredTransport).toBeDefined()
    expect(Array.isArray(device.rooms)).toBe(true)
    expect(Array.isArray(device.groups)).toBe(true)
  })

  it('applies overrides', () => {
    const device = createTestDevice({ name: 'My Device' })
    expect(device.name).toBe('My Device')
  })
})

describe('createTestLightState', () => {
  it('produces a valid LightState', () => {
    const state = createTestLightState()
    expect(state).toBeDefined()
  })

  it('applies overrides', () => {
    const state = createTestLightState({ on: false })
    expect(state.on).toBe(false)
  })
})

describe('createMusicalTick', () => {
  it('type is musical', () => {
    expect(createMusicalTick().type).toBe('musical')
  })

  it('applies overrides', () => {
    const tick = createMusicalTick({ bpm: 140 })
    expect(tick.bpm).toBe(140)
  })
})

describe('createClockTick', () => {
  it('type is clock', () => {
    expect(createClockTick().type).toBe('clock')
  })

  it('applies overrides', () => {
    const tick = createClockTick({ ms: 5000 })
    expect(tick.ms).toBe(5000)
  })
})

describe('createTestRoom', () => {
  it('produces a valid Room', () => {
    const room = createTestRoom()
    expect(room.id).toBeDefined()
    expect(room.name).toBeDefined()
  })

  it('applies overrides', () => {
    const room = createTestRoom({ name: 'Studio' })
    expect(room.name).toBe('Studio')
  })
})

describe('createTestGroup', () => {
  it('produces a valid Group', () => {
    const group = createTestGroup()
    expect(group.id).toBeDefined()
    expect(group.name).toBeDefined()
  })
})

describe('createTestCue', () => {
  it('produces a valid Cue', () => {
    const cue = createTestCue()
    expect(cue.id).toBeDefined()
    expect(cue.states).toBeDefined()
    expect(typeof cue.fadeIn).toBe('number')
    expect(typeof cue.fadeOut).toBe('number')
  })
})

describe('createTestCueList', () => {
  it('produces a valid CueList', () => {
    const list = createTestCueList()
    expect(list.id).toBeDefined()
    expect(Array.isArray(list.cues)).toBe(true)
  })
})

describe('createTestShow', () => {
  it('produces a valid Show', () => {
    const show = createTestShow()
    expect(show.id).toBeDefined()
    expect(Array.isArray(show.cueLists)).toBe(true)
    expect(show.patch).toBeDefined()
    expect(show.fixtures).toBeDefined()
  })
})

describe('createTestFixtureProfile', () => {
  it('produces a valid FixtureProfile', () => {
    const profile = createTestFixtureProfile()
    expect(profile.id).toBeDefined()
    expect(profile.name).toBeDefined()
    expect(Array.isArray(profile.modes)).toBe(true)
  })
})
