import { DEFAULT_SKIN, SKIN_IDS } from "./skins.ts";
import type { SkinId } from "./skins.ts";

export const SKIN_STORAGE_KEY = "overtime.skin";

/**
 * The saved skin, or skin 1 when nothing valid is saved or storage cannot be
 * read (private windows, blocked site data, no storage at all).
 */
export function loadSkin(storage?: Pick<Storage, "getItem">): SkinId {
  try {
    const raw = (storage ?? globalThis.localStorage).getItem(SKIN_STORAGE_KEY);
    return SKIN_IDS.find((id) => String(id) === raw) ?? DEFAULT_SKIN;
  } catch {
    return DEFAULT_SKIN;
  }
}

/** Remember the skin. Storage problems are ignored: it is only a convenience. */
export function saveSkin(id: SkinId, storage?: Pick<Storage, "setItem">): void {
  try {
    (storage ?? globalThis.localStorage).setItem(SKIN_STORAGE_KEY, String(id));
  } catch {
    // Not persisted; the choice still applies for this session.
  }
}
