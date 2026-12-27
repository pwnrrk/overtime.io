import { State, states } from "../State";
import { Player } from "../../objects/Player";

export class Running extends State {
  player: Player;
  constructor(player: Player) {
    super("RUNNING");
    this.player = player;
  }
  enter(): void {
    this.player.animator.play("run");
  }
  handleInput(keys: string[]): void {
    if (!keys.includes("a") && !keys.includes("d") && !keys.includes("ArrowRight") && !keys.includes("ArrowLeft")) {
      this.player.setState(states.IDLING);
    } else if (keys.includes("w") || keys.includes("ArrowUp") || keys.includes(" ")) {
      this.player.setState(states.JUMPING);
    }
  }
}
