import { useState } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";

import { GenericCase } from "./GenericCase";
import { MotherboardModel } from "./MotherBoardModel";
import { GpuModel } from "./GpuModel";

import type { Build } from "../../types/build";

type PcViewerProps = {
    build: Build; 
};

export function PcViewer({ build }: PcViewerProps) {
    const [autoRotate, setAutoRotate] = useState(true);
    const [isPanelOpen, setIsPanelOpen] = useState(false);

    function handleManualInteraction() {
        setAutoRotate(false);
    }

  return (
    <main className="pc-viewer">
      <h2>PC Viewer</h2>

      <div className="pc-canvas">

        {!build.pcCase &&
        !build.motherboard &&
        !build.gpu &&
        !build.cpu &&
        !build.ram &&
        !build.psu &&
        !build.cooling &&
        !build.storage && (
            <div className="viewer-empty-state">
                Select components to see them in the 3D viewer.
            </div>
        )}

       {build.pcCase && (
            <button
                className="panel-toggle"
                onClick={() => setIsPanelOpen((current) => !current)}
            >
                {isPanelOpen ? "Close panel" : "Open panel"}
            </button>
        )}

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

            {build.pcCase && (
                <GenericCase
                    width= {build.pcCase.widthMm}
                    height={build.pcCase.heightMm}
                    depth={build.pcCase.depthMm}
                    isPanelOpen={isPanelOpen}
                />
            )}

            {build.motherboard && (
              <group
                position={
                  build.pcCase
                    ? [0.75, 0.5, -0.9]
                    : [0, 0, 0]
                }
              >
                <MotherboardModel
                  widthMm={build.motherboard.widthMm}
                  heightMm={build.motherboard.heightMm}
                />
              </group>
            )}
      
            {build.gpu && (
              <group
                position={
                  build.pcCase
                    ? [0, -0.1, -0.8]
                    : [0, 0, 0]
                }
                rotation={
                  build.pcCase
                    ? [0, 0, 0]
                    : [0, Math.PI / 2, 0]
                }
              >
                <GpuModel
                  widthMm={build.gpu.widthMm}
                  heightMm={build.gpu.heightMm}
                  lengthMm={build.gpu.lengthMm}
                />
              </group>
            )}

          <OrbitControls
            target={[0, 0, 0]}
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