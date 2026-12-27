import { Player } from "../../objects/Player";
import { State, states } from "../State";

export class Falling extends State {
  player: Player;
  constructor(player: Player) {
    super("FALLING");
    this.player = player;
  }
  enter(): void {
    this.player.animator.play("fall");
  }
  handleInput(): void {
    if (this.player.onGround()) {
      this.player.setState(states.RUNNING);
    } else {
      this.player.tryAirJump();
    }
  }
}
