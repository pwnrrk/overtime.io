import { State, states } from "../State";
import { Player } from "../../objects/Player";

export class DoubleJumping extends State {
  player: Player;
  jumpPower: number = 18;
  constructor(player: Player) {
    super("DOUBLE_JUMPING");
    this.player = player;
  }
  enter(): void {
    this.player.animator.play("doubleJump");
    // Absolute, not `-=`: replaces any downward speed from a fall.
    this.player.vy = -this.jumpPower;
  }
  handleInput(): void {
    if (this.player.vy > this.player.weight) {
      this.player.setState(states.FALLING);
    }
  }
}
