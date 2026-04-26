import { describe, it, expect } from 'vitest'
import { deviceInRoom, deviceInGroup } from '../../src/index.js'
import { createTestDevice } from '../../src/testing/index.js'
import type { RoomId, GroupId } from '../../src/index.js'

const brand = <T extends string>(value: string): T => value as T

describe('deviceInRoom', () => {
  it('returns true if device is in the room', () => {
    const roomId = brand<RoomId>('room-1')
    const device = createTestDevice({ rooms: [roomId] })
    expect(deviceInRoom(device, roomId)).toBe(true)
  })

  it('returns false if device is not in the room', () => {
    const device = createTestDevice({ rooms: [] })
    expect(deviceInRoom(device, brand<RoomId>('room-1'))).toBe(false)
  })

  it('returns false if device is in a different room', () => {
    const device = createTestDevice({ rooms: [brand<RoomId>('room-2')] })
    expect(deviceInRoom(device, brand<RoomId>('room-1'))).toBe(false)
  })
})

describe('deviceInGroup', () => {
  it('returns true if device is in the group', () => {
    const groupId = brand<GroupId>('group-1')
    const device = createTestDevice({ groups: [groupId] })
    expect(deviceInGroup(device, groupId)).toBe(true)
  })

  it('returns false if device is not in the group', () => {
    const device = createTestDevice({ groups: [] })
    expect(deviceInGroup(device, brand<GroupId>('group-1'))).toBe(false)
  })
})
