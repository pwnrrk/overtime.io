import appearing from "../../assets/1 Main Characters/Appearing.png";
import disappearing from "../../assets/1 Main Characters/Desappearing.png";

import idle1 from "../../assets/1 Main Characters/1/Idle.png";
import run1 from "../../assets/1 Main Characters/1/Run.png";
import jump1 from "../../assets/1 Main Characters/1/Jump.png";
import fall1 from "../../assets/1 Main Characters/1/Fall.png";
import doubleJump1 from "../../assets/1 Main Characters/1/Double_Jump.png";
import hit1 from "../../assets/1 Main Characters/1/Hit.png";

import idle2 from "../../assets/1 Main Characters/2/Idle.png";
import run2 from "../../assets/1 Main Characters/2/Run.png";
import jump2 from "../../assets/1 Main Characters/2/Jump.png";
import fall2 from "../../assets/1 Main Characters/2/Fall.png";
import doubleJump2 from "../../assets/1 Main Characters/2/Double_Jump.png";
import hit2 from "../../assets/1 Main Characters/2/Hit.png";

import idle3 from "../../assets/1 Main Characters/3/Idle.png";
import run3 from "../../assets/1 Main Characters/3/Run.png";
import jump3 from "../../assets/1 Main Characters/3/Jump.png";
import fall3 from "../../assets/1 Main Characters/3/Fall.png";
import doubleJump3 from "../../assets/1 Main Characters/3/Double_Jump.png";
import hit3 from "../../assets/1 Main Characters/3/Hit.png";

import type {
  AnimationDef,
  EffectSheets,
  SkinId,
  SkinSheets,
} from "./skins";

const CHARACTER_FRAME = 32;
const EFFECT_FRAME = 96;

const character = (
  src: string,
  frames: number,
  loop: boolean,
): AnimationDef => ({ src, frames, frameSize: CHARACTER_FRAME, loop });

const sheets = (s: {
  idle: string;
  run: string;
  jump: string;
  fall: string;
  doubleJump: string;
  hit: string;
}): SkinSheets => ({
  idle: character(s.idle, 11, true),
  run: character(s.run, 12, true),
  jump: character(s.jump, 1, true),
  fall: character(s.fall, 1, true),
  doubleJump: character(s.doubleJump, 6, false),
  hit: character(s.hit, 7, false),
});

// To add a skin: add its id to SKIN_IDS in skins.ts and one entry here.
export const characters: Record<SkinId, SkinSheets> = {
  1: sheets({
    idle: idle1,
    run: run1,
    jump: jump1,
    fall: fall1,
    doubleJump: doubleJump1,
    hit: hit1,
  }),
  2: sheets({
    idle: idle2,
    run: run2,
    jump: jump2,
    fall: fall2,
    doubleJump: doubleJump2,
    hit: hit2,
  }),
  3: sheets({
    idle: idle3,
    run: run3,
    jump: jump3,
    fall: fall3,
    doubleJump: doubleJump3,
    hit: hit3,
  }),
};

// Shared by every skin.
export const effects: EffectSheets = {
  appearing: { src: appearing, frames: 7, frameSize: EFFECT_FRAME, loop: false },
  disappearing: {
    src: disappearing,
    frames: 7,
    frameSize: EFFECT_FRAME,
    loop: false,
  },
};
