import { useState } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";

import { GenericCase } from "./GenericCase";

export function PcViewer() {
    const [autoRotate, setAutoRotate] = useState(true);

    function handleManualInteraction() {
        setAutoRotate(false);
    }

  return (
    <main className="pc-viewer">
      <h2>PC Viewer</h2>

      <div className="pc-canvas">
        <Canvas
          camera={{
            position: [7, 5, 8],
            fov: 45,
          }}
        >
          <ambientLight intensity={1.5} />

          <directionalLight
            position={[5, 8, 5]}
            intensity={2}
          />

          <directionalLight
            position={[-5, 3, -5]}
            intensity={1}
          />

          <GenericCase />

          <OrbitControls
            enableDamping
            dampingFactor={0.05}
            autoRotate={autoRotate}
            autoRotateSpeed={0.2}
            onStart={handleManualInteraction}
          />
        </Canvas>
      </div>
    </main>
  );
}