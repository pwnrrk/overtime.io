/**
 * Decides when the player may jump again in mid-air. Pure logic: feed it the
 * jump key and ground state once per tick with `update`, then ask
 * `tryConsume` from the states that can double jump.
 *
 * An air jump needs a fresh key press (a press edge) while airborne, so a
 * key held through the first jump never triggers it.
 */
export class AirJump {
  private readonly maxAirJumps: number;
  private left: number;
  private wasHeld = false;
  private pressedThisTick = false;
  private groundedThisTick = true;

  constructor(maxAirJumps: number = 1) {
    this.maxAirJumps = maxAirJumps;
    this.left = maxAirJumps;
  }

  get airJumpsLeft(): number {
    return this.left;
  }

  update(jumpHeld: boolean, onGround: boolean): void {
    this.pressedThisTick = jumpHeld && !this.wasHeld;
    this.wasHeld = jumpHeld;
    this.groundedThisTick = onGround;
    if (onGround) this.left = this.maxAirJumps;
  }

  tryConsume(): boolean {
    if (this.groundedThisTick || !this.pressedThisTick || this.left <= 0) {
      return false;
    }
    this.left--;
    this.pressedThisTick = false;
    return true;
  }

  reset(): void {
    this.left = this.maxAirJumps;
    this.wasHeld = false;
    this.pressedThisTick = false;
  }
}
