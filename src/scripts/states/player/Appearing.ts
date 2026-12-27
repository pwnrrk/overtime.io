import { State, states } from "../State";
import { Player } from "../../objects/Player";

export class Appearing extends State {
  player: Player;
  constructor(player: Player) {
    super("APPEARING");
    this.player = player;
    this.frozen = true;
  }
  enter(): void {
    this.player.animator.play("appearing");
  }
  handleInput(): void {
    if (this.player.animator.done) this.player.setState(states.IDLING);
  }
}
