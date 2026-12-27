import type {
  AnimationDef,
  AnimationName,
  EffectName,
  EffectSheets,
  SkinId,
  SkinSheets,
} from "./skins.ts";

type Name = AnimationName | EffectName;

export interface AnimatorOptions {
  skins: Record<SkinId, SkinSheets>;
  effects: EffectSheets;
  skin: SkinId;
  /** Edge length of the player's box; effects are centered on it. */
  boxSize: number;
  /** Throw on unknown names and warn about sheets of the wrong width. */
  dev?: boolean;
  loadImage?: (src: string) => HTMLImageElement;
}

const hasOwn = (target: object, key: string): boolean =>
  Object.prototype.hasOwnProperty.call(target, key);

const defaultLoadImage = (src: string): HTMLImageElement => {
  const image = new Image();
  image.src = src;
  return image;
};

/**
 * Plays sprite-sheet animations for a character skin. It only counts frames
 * and draws; the caller decides when a frame is due (`update(advance)`).
 * Facing left is drawn flipped, so sheets only need to face right.
 */
export class Animator {
  private readonly skins: Record<SkinId, SkinSheets>;
  private readonly effects: EffectSheets;
  private readonly boxSize: number;
  private readonly dev: boolean;
  private readonly loadImage: (src: string) => HTMLImageElement;
  private readonly images = new Map<string, HTMLImageElement>();
  private readonly failed = new WeakSet<HTMLImageElement>();

  private skinId: SkinId;
  private name: Name = "idle";
  private frameIndex = 0;
  private finished = false;

  constructor(options: AnimatorOptions) {
    this.skins = options.skins;
    this.effects = options.effects;
    this.skinId = options.skin;
    this.boxSize = options.boxSize;
    this.dev = options.dev ?? false;
    this.loadImage = options.loadImage ?? defaultLoadImage;

    for (const sheets of Object.values(this.skins)) {
      for (const def of Object.values(sheets)) this.preload(def);
    }
    for (const def of Object.values(this.effects)) this.preload(def);
  }

  get skin(): SkinId {
    return this.skinId;
  }

  get current(): Name {
    return this.name;
  }

  get frame(): number {
    return this.frameIndex;
  }

  get done(): boolean {
    return this.finished;
  }

  setSkin(id: SkinId): void {
    this.skinId = id;
  }

  play(name: Name): void {
    if (!this.resolve(name)) {
      const message = `Animator: unknown animation "${name}"`;
      if (this.dev) throw new Error(message);
      console.error(message);
      return;
    }
    if (name === this.name && !this.finished) return;
    this.name = name;
    this.frameIndex = 0;
    this.finished = false;
  }

  update(advance: boolean): void {
    if (!advance) return;
    const def = this.resolve(this.name);
    if (!def) return;
    if (def.loop) {
      this.frameIndex = (this.frameIndex + 1) % def.frames;
    } else if (this.frameIndex < def.frames - 1) {
      this.frameIndex++;
    } else {
      this.finished = true;
    }
  }

  draw(
    ctx: CanvasRenderingContext2D,
    x: number,
    y: number,
    facing: "left" | "right",
  ): void {
    const def = this.resolve(this.name);
    if (!def) return;
    const image = this.images.get(def.src);
    if (!image || !image.complete || this.failed.has(image)) return;

    const size = def.frameSize;
    const inset = (this.boxSize - size) / 2;
    const dx = x + inset;
    const dy = y + inset;
    const sx = this.frameIndex * size;

    if (facing === "left" && !this.isEffect(this.name)) {
      const pivot = x + this.boxSize / 2;
      ctx.save();
      ctx.translate(pivot, 0);
      ctx.scale(-1, 1);
      ctx.drawImage(image, sx, 0, size, size, dx - pivot, dy, size, size);
      ctx.restore();
    } else {
      ctx.drawImage(image, sx, 0, size, size, dx, dy, size, size);
    }
  }

  private isEffect(name: Name): boolean {
    return hasOwn(this.effects, name);
  }

  private resolve(name: Name): AnimationDef | undefined {
    if (this.isEffect(name)) return this.effects[name as EffectName];
    const sheets = this.skins[this.skinId];
    return hasOwn(sheets, name) ? sheets[name as AnimationName] : undefined;
  }

  private preload(def: AnimationDef): void {
    if (this.images.has(def.src)) return;
    const image = this.loadImage(def.src);
    this.images.set(def.src, image);
    image.onerror = () => {
      this.failed.add(image);
      console.error(`Animator: failed to load sheet "${def.src}"`);
    };
    if (this.dev) {
      image.onload = () => {
        const expected = def.frames * def.frameSize;
        if (image.naturalWidth !== expected) {
          console.warn(
            `Animator: sheet "${def.src}" is ${image.naturalWidth}px wide, expected ${expected}px (${def.frames} frames x ${def.frameSize}px)`,
          );
        }
      };
    }
  }
}
