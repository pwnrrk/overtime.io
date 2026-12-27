import { State } from "../State";
import { Player } from "../../objects/Player";

export class Disappearing extends State {
  player: Player;
  constructor(player: Player) {
    super("DISAPPEARING");
    this.player = player;
    this.frozen = true;
  }
  enter(): void {
    this.player.animator.play("disappearing");
  }
  handleInput(): void {
    if (this.player.animator.done) this.player.completeRespawn();
  }
}
