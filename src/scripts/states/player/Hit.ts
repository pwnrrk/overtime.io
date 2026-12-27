import { State, states } from "../State";
import { Player } from "../../objects/Player";

export class Hit extends State {
  player: Player;
  constructor(player: Player) {
    super("HIT");
    this.player = player;
    this.locksControls = true;
  }
  enter(): void {
    this.player.animator.play("hit");
  }
  handleInput(): void {
    if (this.player.animator.done) {
      this.player.setState(
        this.player.onGround() ? states.IDLING : states.FALLING,
      );
    }
  }
}
