// ─── Room + Group Types ───────────────────────────────────────────────────────
// Tag-based membership — devices can be in multiple rooms/groups, are moveable

import type { GroupId, RoomId } from './ids.js';

export type Room = {
  readonly id: RoomId;
  readonly name: string;
  readonly parentRoom?: RoomId;
};

export type Group = {
  readonly id: GroupId;
  readonly name: string;
  readonly parentGroup?: GroupId;
};
