import test from "node:test";
import assert from "node:assert/strict";
import { AirJump } from "../src/scripts/misc/AirJump.ts";

test("ground jump press never double jumps", () => {
  const air = new AirJump();
  air.update(true, true);
  assert.equal(air.tryConsume(), false);
  for (let tick = 0; tick < 5; tick++) {
    air.update(true, false);
    assert.equal(air.tryConsume(), false);
  }
  assert.equal(air.airJumpsLeft, 1);
});

test("fresh press in air consumes the jump", () => {
  const air = new AirJump();
  air.update(false, false);
  air.update(true, false);
  assert.equal(air.tryConsume(), true);
  assert.equal(air.tryConsume(), false);
  assert.equal(air.airJumpsLeft, 0);
});

test("release then press again after a ground jump", () => {
  const air = new AirJump();
  air.update(true, true);
  air.update(false, false);
  air.update(true, false);
  assert.equal(air.tryConsume(), true);
});

test("only one per airtime, refilled on landing", () => {
  const air = new AirJump();
  air.update(false, false);
  air.update(true, false);
  assert.equal(air.tryConsume(), true);

  air.update(false, false);
  air.update(true, false);
  assert.equal(air.tryConsume(), false);

  air.update(false, true);
  air.update(false, false);
  air.update(true, false);
  assert.equal(air.tryConsume(), true);
});

test("walking off a ledge keeps the jump", () => {
  const air = new AirJump();
  air.update(false, true);
  air.update(false, false);
  air.update(true, false);
  assert.equal(air.tryConsume(), true);
});

test("tryConsume on the ground is false even right after a press", () => {
  const air = new AirJump();
  air.update(false, true);
  air.update(true, true);
  assert.equal(air.tryConsume(), false);
  assert.equal(air.airJumpsLeft, 1);
});

test("reset refills and forgets the held key", () => {
  const air = new AirJump();
  air.update(false, false);
  air.update(true, false);
  assert.equal(air.tryConsume(), true);
  air.reset();
  assert.equal(air.airJumpsLeft, 1);
  air.update(true, false);
  assert.equal(air.tryConsume(), true);
});

test("maxAirJumps = 2 allows two presses", () => {
  const air = new AirJump(2);
  for (let press = 0; press < 2; press++) {
    air.update(false, false);
    air.update(true, false);
    assert.equal(air.tryConsume(), true);
  }
  air.update(false, false);
  air.update(true, false);
  assert.equal(air.tryConsume(), false);
});
