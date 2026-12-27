import "./App.css";
import { useEffect, useRef } from "react";
import { useEngine } from "./engine";
import { SKIN_IDS } from "./scripts/characters/skins";

export default function App() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const { start, isRunning, toggleCollisionBox, respawn, hit, skin, setSkin } =
    useEngine();

  useEffect(() => {
    if (!isRunning) start(canvasRef.current);
  }, [isRunning, start]);

  return (
    <>
      <canvas ref={canvasRef} id="game" className="main" />
      <div id="ui-overlay">
        <button type="button" onClick={respawn}>
          Re-spawn
        </button>
        <button type="button" onClick={hit}>
          Hit
        </button>
        {SKIN_IDS.map((id) => (
          <button
            type="button"
            key={id}
            aria-pressed={skin === id}
            className={skin === id ? "active" : undefined}
            onClick={() => setSkin(id)}
          >
            Skin {id}
          </button>
        ))}
        <button type="button" onClick={toggleCollisionBox}>
          Toggle Collision Box
        </button>
      </div>
    </>
  );
}
