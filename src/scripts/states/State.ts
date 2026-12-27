export enum states {
  IDLING = 0,
  RUNNING = 1,
  JUMPING = 2,
  FALLING = 3,
  DOUBLE_JUMPING = 4,
  HIT = 5,
}

export abstract class State {
  state: string;
  /** While true the player ignores movement keys (gravity still applies). */
  locksControls: boolean = false;
  constructor(state: string) {
    this.state = state;
  }
  abstract enter(): void;
  abstract handleInput(keys: string[]): void;
}
