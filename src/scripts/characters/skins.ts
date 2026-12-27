// Skin ids and sheet shapes. No asset imports here, so plain Node can load
// this file (the unit tests do).

export const SKIN_IDS = [1, 2, 3] as const;
export type SkinId = (typeof SKIN_IDS)[number];
export const DEFAULT_SKIN: SkinId = 1;

export function isSkinId(value: unknown): value is SkinId {
  return SKIN_IDS.some((id) => id === value);
}

export type AnimationName =
  | "idle"
  | "run"
  | "jump"
  | "fall"
  | "doubleJump"
  | "hit";

export type EffectName = "appearing" | "disappearing";

export interface AnimationDef {
  src: string;
  frames: number;
  frameSize: number;
  loop: boolean;
}

export type SkinSheets = Record<AnimationName, AnimationDef>;
export type EffectSheets = Record<EffectName, AnimationDef>;
