import { State, states } from "../State";
import { Player } from "../../objects/Player";

export class Idling extends State {
  player: Player;
  constructor(player: Player) {
    super("IDLING");
    this.player = player;
  }
  enter(): void {
    this.player.animator.play("idle");
  }
  handleInput(keys: string[]): void {
    if (keys.includes("d") || keys.includes("a") || keys.includes("ArrowRight") || keys.includes("ArrowLeft")) {
      this.player.setState(states.RUNNING);
    } else if (keys.includes("w") || keys.includes(" ") || keys.includes("ArrowUp")) {
      this.player.setState(states.JUMPING);
    }
  }
}
