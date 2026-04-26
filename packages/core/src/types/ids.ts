// ─── Domain ID Types ─────────────────────────────────────────────────────────
// Branded string types — prevents passing RoomId where DeviceId is expected at compile time

export type DeviceId = string & { readonly _brand: 'DeviceId' };
export type RoomId = string & { readonly _brand: 'RoomId' };
export type GroupId = string & { readonly _brand: 'GroupId' };
export type SegmentId = string & { readonly _brand: 'SegmentId' };
export type CueId = string & { readonly _brand: 'CueId' };
export type CueListId = string & { readonly _brand: 'CueListId' };
export type ShowId = string & { readonly _brand: 'ShowId' };
export type SceneId = string & { readonly _brand: 'SceneId' };
export type ProgramId = string & { readonly _brand: 'ProgramId' };
export type FixtureProfileId = string & { readonly _brand: 'FixtureProfileId' };
