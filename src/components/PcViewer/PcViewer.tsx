import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";

import { GenericCase } from "./GenericCase";


export function PcViewer() {
  return (
    <main className="pc-viewer">
      <h2>PC Viewer</h2>

      <div className="pc-canvas">
        <Canvas camera={{ position: [6, 5, 7], fov: 50 }}>
          <ambientLight intensity={1.2} />

          <directionalLight
            position={[5, 5, 5]}
            intensity={2}
          />

          <GenericCase />

          <OrbitControls />
        </Canvas>
      </div>
    </main>
  );
}