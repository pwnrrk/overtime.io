export enum states {
  IDLING = 0,
  RUNNING = 1,
  JUMPING = 2,
  FALLING = 3,
  DOUBLE_JUMPING = 4,
  HIT = 5,
  DISAPPEARING = 6,
  APPEARING = 7,
}

export abstract class State {
  state: string;
  /** While true the player ignores movement keys (gravity still applies). */
  locksControls: boolean = false;
  /**
   * While true the player is in a spawn effect: no movement or physics, and
   * no collisions, so an invisible player cannot collect or bump anything.
   */
  frozen: boolean = false;
  constructor(state: string) {
    this.state = state;
  }
  abstract enter(): void;
  abstract handleInput(keys: string[]): void;
}
