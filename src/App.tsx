import "./App.css";
import { useEffect, useRef } from "react";
import { useEngine } from "./engine";

export default function App() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const { start, isRunning, toggleCollisionBox, respawn, hit } = useEngine();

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
        <button type="button" onClick={toggleCollisionBox}>
          Toggle Collision Box
        </button>
      </div>
    </>
  );
}
