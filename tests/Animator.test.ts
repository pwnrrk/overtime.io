import test from "node:test";
import assert from "node:assert/strict";
import { Animator } from "../src/scripts/characters/Animator.ts";
import type {
  AnimationDef,
  AnimationName,
  EffectSheets,
  SkinId,
  SkinSheets,
} from "../src/scripts/characters/skins.ts";

const def = (
  src: string,
  frames: number,
  loop: boolean,
  frameSize = 32,
): AnimationDef => ({ src, frames, frameSize, loop });

function makeSheets(id: SkinId): SkinSheets {
  const p = (name: AnimationName) => `skin${id}/${name}`;
  return {
    idle: def(p("idle"), 11, true),
    run: def(p("run"), 12, true),
    jump: def(p("jump"), 1, true),
    fall: def(p("fall"), 1, true),
    doubleJump: def(p("doubleJump"), 6, false),
    hit: def(p("hit"), 7, false),
  };
}

const effects: EffectSheets = {
  appearing: def("fx/appearing", 7, false, 96),
  disappearing: def("fx/disappearing", 7, false, 96),
};

interface FakeImage {
  src: string;
  complete: boolean;
  naturalWidth: number;
  onload: (() => void) | null;
  onerror: (() => void) | null;
}

function setup(options: { dev?: boolean; skin?: SkinId } = {}) {
  const images = new Map<string, FakeImage>();
  let loads = 0;
  const loadImage = (src: string) => {
    loads++;
    const image: FakeImage = {
      src,
      complete: true,
      naturalWidth: 0,
      onload: null,
      onerror: null,
    };
    images.set(src, image);
    return image as unknown as HTMLImageElement;
  };
  const animator = new Animator({
    skins: { 1: makeSheets(1), 2: makeSheets(2), 3: makeSheets(3) },
    effects,
    skin: options.skin ?? 1,
    boxSize: 32,
    dev: options.dev,
    loadImage,
  });
  return { animator, images, loads: () => loads };
}

function recordingCtx() {
  const calls: unknown[][] = [];
  const ctx = new Proxy(
    {},
    {
      get:
        (_target, method) =>
        (...args: unknown[]) => {
          calls.push([method, ...args]);
        },
    },
  ) as unknown as CanvasRenderingContext2D;
  return { ctx, calls };
}

function advance(animator: Animator, times: number) {
  for (let i = 0; i < times; i++) animator.update(true);
}

test("starts on idle frame 0, not done", () => {
  const { animator } = setup();
  assert.equal(animator.current, "idle");
  assert.equal(animator.frame, 0);
  assert.equal(animator.done, false);
  assert.equal(animator.skin, 1);
});

test("update(false) never advances", () => {
  const { animator } = setup();
  animator.update(false);
  animator.update(false);
  assert.equal(animator.frame, 0);
});

test("update(true) advances one frame", () => {
  const { animator } = setup();
  animator.update(true);
  assert.equal(animator.frame, 1);
});

test("looping animation wraps", () => {
  const { animator } = setup();
  advance(animator, 11);
  assert.equal(animator.frame, 0);
  assert.equal(animator.done, false);
});

test("one-shot stops and reports done", () => {
  const { animator } = setup();
  animator.play("hit");
  advance(animator, 6);
  assert.equal(animator.frame, 6);
  assert.equal(animator.done, false);
  animator.update(true);
  assert.equal(animator.done, true);
  assert.equal(animator.frame, 6);
  advance(animator, 3);
  assert.equal(animator.frame, 6);
  assert.equal(animator.done, true);
});

test("play of the current animation is a no-op", () => {
  const { animator } = setup();
  advance(animator, 4);
  animator.play("idle");
  assert.equal(animator.frame, 4);
});

test("play of another resets frame and done", () => {
  const { animator } = setup();
  advance(animator, 4);
  animator.play("run");
  assert.equal(animator.current, "run");
  assert.equal(animator.frame, 0);
  assert.equal(animator.done, false);
});

test("finished one-shot restarts when played again", () => {
  const { animator } = setup();
  animator.play("hit");
  advance(animator, 7);
  assert.equal(animator.done, true);
  animator.play("hit");
  assert.equal(animator.frame, 0);
  assert.equal(animator.done, false);
});

test("setSkin keeps action and frame", () => {
  const { animator, images } = setup();
  animator.play("run");
  advance(animator, 3);
  animator.setSkin(2);
  assert.equal(animator.skin, 2);
  assert.equal(animator.current, "run");
  assert.equal(animator.frame, 3);
  const { ctx, calls } = recordingCtx();
  animator.draw(ctx, 0, 0, "right");
  assert.equal(calls[0][1], images.get("skin2/run"));
});

test("draw facing right", () => {
  const { animator, images } = setup();
  const { ctx, calls } = recordingCtx();
  animator.draw(ctx, 100, 50, "right");
  assert.deepEqual(calls, [
    ["drawImage", images.get("skin1/idle"), 0, 0, 32, 32, 100, 50, 32, 32],
  ]);
});

test("draw facing left flips about the box center", () => {
  const { animator, images } = setup();
  const { ctx, calls } = recordingCtx();
  animator.draw(ctx, 100, 50, "left");
  assert.deepEqual(calls, [
    ["save"],
    ["translate", 116, 0],
    ["scale", -1, 1],
    ["drawImage", images.get("skin1/idle"), 0, 0, 32, 32, -16, 50, 32, 32],
    ["restore"],
  ]);
});

test("effects are centered and never flip", () => {
  const { animator, images } = setup();
  animator.play("appearing");
  advance(animator, 2);
  const { ctx, calls } = recordingCtx();
  animator.draw(ctx, 100, 200, "left");
  assert.deepEqual(calls, [
    ["drawImage", images.get("fx/appearing"), 192, 0, 96, 96, 68, 168, 96, 96],
  ]);
});

test("draw skips a sheet that has not loaded", () => {
  const { animator, images } = setup();
  images.get("skin1/idle")!.complete = false;
  const { ctx, calls } = recordingCtx();
  animator.draw(ctx, 0, 0, "right");
  assert.deepEqual(calls, []);
});

test("draw skips and logs after onerror", (t) => {
  const error = t.mock.method(console, "error", () => {});
  const { animator, images } = setup();
  images.get("skin1/idle")!.onerror!();
  assert.equal(error.mock.callCount(), 1);
  assert.match(String(error.mock.calls[0].arguments[0]), /skin1\/idle/);
  const { ctx, calls } = recordingCtx();
  animator.draw(ctx, 0, 0, "right");
  assert.deepEqual(calls, []);
});

test("preloads every sheet once", () => {
  const { images, loads } = setup();
  assert.equal(images.size, 20);
  assert.equal(loads(), 20);
});

test("unknown name throws in dev", () => {
  const { animator } = setup({ dev: true });
  assert.throws(() => animator.play("nope" as AnimationName), /nope/);
});

test("unknown name is logged and ignored outside dev", (t) => {
  const error = t.mock.method(console, "error", () => {});
  const { animator } = setup({ dev: false });
  animator.play("nope" as AnimationName);
  assert.equal(error.mock.callCount(), 1);
  assert.equal(animator.current, "idle");
});

test("dev width warning names the sheet", (t) => {
  const warn = t.mock.method(console, "warn", () => {});
  const { images } = setup({ dev: true });
  const idle = images.get("skin1/idle")!;
  idle.naturalWidth = 100;
  idle.onload!();
  assert.equal(warn.mock.callCount(), 1);
  assert.match(String(warn.mock.calls[0].arguments[0]), /skin1\/idle/);
});

test("no width warning outside dev", (t) => {
  const warn = t.mock.method(console, "warn", () => {});
  const { images } = setup({ dev: false });
  const idle = images.get("skin1/idle")!;
  idle.naturalWidth = 100;
  idle.onload?.();
  assert.equal(warn.mock.callCount(), 0);
});
