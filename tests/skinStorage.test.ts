import test from "node:test";
import assert from "node:assert/strict";
import {
  SKIN_STORAGE_KEY,
  loadSkin,
  saveSkin,
} from "../src/scripts/characters/skinStorage.ts";
import { isSkinId } from "../src/scripts/characters/skins.ts";

const storageReturning = (value: string | null) => ({
  getItem: () => value,
});

test("nothing stored gives skin 1", () => {
  assert.equal(loadSkin(storageReturning(null)), 1);
});

test("stored 2 and 3 are restored", () => {
  assert.equal(loadSkin(storageReturning("2")), 2);
  assert.equal(loadSkin(storageReturning("3")), 3);
});

test("garbage falls back to skin 1", () => {
  for (const junk of ["0", "4", "abc", "", " 2", "2.5", "[2]", "NaN"]) {
    assert.equal(loadSkin(storageReturning(junk)), 1, `value ${JSON.stringify(junk)}`);
  }
});

test("a throwing getItem falls back to skin 1", () => {
  const storage = {
    getItem: () => {
      throw new Error("denied");
    },
  };
  assert.equal(loadSkin(storage), 1);
});

test("loadSkin works with no storage available", () => {
  assert.ok(isSkinId(loadSkin()));
});

test("loadSkin reads the documented key", () => {
  const keys: string[] = [];
  loadSkin({
    getItem: (key: string) => {
      keys.push(key);
      return null;
    },
  });
  assert.deepEqual(keys, ["overtime.skin"]);
  assert.equal(SKIN_STORAGE_KEY, "overtime.skin");
});

test("saveSkin writes the id as a string", () => {
  const writes: [string, string][] = [];
  saveSkin(3, {
    setItem: (key: string, value: string) => {
      writes.push([key, value]);
    },
  });
  assert.deepEqual(writes, [["overtime.skin", "3"]]);
});

test("a throwing setItem does not throw", () => {
  assert.doesNotThrow(() =>
    saveSkin(2, {
      setItem: () => {
        throw new Error("quota");
      },
    }),
  );
});

test("saveSkin works with no storage available", () => {
  assert.doesNotThrow(() => saveSkin(2));
});
