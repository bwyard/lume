// ─── Device Utilities ─────────────────────────────────────────────────────────

import type { Device } from '../types/device.js';
import type { GroupId, RoomId } from '../types/ids.js';

export const deviceInRoom = (device: Device, roomId: RoomId): boolean =>
  device.rooms.includes(roomId);

export const deviceInGroup = (device: Device, groupId: GroupId): boolean =>
  device.groups.includes(groupId);
