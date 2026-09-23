import { useState } from "react";
import "./App.css"

import { ComponentSidebar } from "./components/ComponentSidebar/ComponentSidebar"
import { PcViewer } from "./components/PcViewer/PcViewer"
import { BuildSummary } from "./components/BuildSummary/BuildSummary"

import type { Cpu } from "./types/cpu";
import type { Gpu } from "./types/gpu";
import type { Motherboard } from "./types/motherboard";

import type { Build } from "./types/build";

function App() {
  const [build, setBuild] = useState<Build>({
    cpu: null,
    gpu: null,
    motherboard: null,
  });

  function handleCpuSelect(cpu: Cpu) {
    setBuild((currentBuild) => ({
      ...currentBuild,
      cpu: cpu,
    }));
  }

  function handleGpuSelect(gpu : Gpu) {
    setBuild((currentBuild) => ({
      ...currentBuild,
      gpu: gpu,
    }));
  }
   function handleMotherboardSelect(motherboard : Motherboard) {
    setBuild((currentBuild) => ({
      ...currentBuild,
      motherboard: motherboard,
    }));
  }

  return (
    <div className="app-layout">
      
      <ComponentSidebar 
      onCpuSelect={handleCpuSelect}
      onGpuSelect={handleGpuSelect}
      onMotherboardSelect={handleMotherboardSelect} 
      />

      <PcViewer />

      <BuildSummary build={build} />
    </div>
  );
}

export default App;