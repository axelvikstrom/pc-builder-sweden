import { useState } from "react";
import "./App.css"

import { ComponentSidebar } from "./components/ComponentSidebar/ComponentSidebar"
import { PcViewer } from "./components/PcViewer/PcViewer"
import { BuildSummary } from "./components/BuildSummary/BuildSummary"

import type { Cpu } from "./types/cpu";
import type { Gpu } from "./types/gpu";
import type { Motherboard } from "./types/motherboard";
import type { Ram } from "./types/ram";
import type { PcCase } from "./types/case";
import type { Psu } from "./types/psu";
import type { Cooling } from "./types/cooling";
import type { Storage } from "./types/storage";

import type { Build } from "./types/build";

function App() {
  const [build, setBuild] = useState<Build>({
    cpu: null,
    gpu: null,
    motherboard: null,
    ram: null,
    pcCase: null,
    psu: null,
    cooling: null,
    storage: null,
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

  function handleRamSelect(ram: Ram) {
    setBuild((currentBuild) => ({
      ...currentBuild,
      ram: ram,
    }));
  }

  function handleCaseSelect(pcCase: PcCase) {
    setBuild((currentBuild) => ({
      ...currentBuild,
      pcCase: pcCase,
    }));
  }

  function handlePsuSelect(psu: Psu) {
    setBuild((currentBuild) => ({
      ...currentBuild,
      psu: psu,
    }));
  }

  function handleCoolingSelect(cooling: Cooling) {
    setBuild((currentBuild) => ({
      ...currentBuild,
      cooling: cooling,
    }));
  }

  function handleStorageSelect(storage: Storage) {
    setBuild((currentBuild) => ({
      ...currentBuild,
      storage: storage,
    }));
  }

  return (
    <div className="app-layout">
      
      <ComponentSidebar 
      onCpuSelect={handleCpuSelect}
      onGpuSelect={handleGpuSelect}
      onMotherboardSelect={handleMotherboardSelect} 
      onRamSelect={handleRamSelect}
      onCaseSelect={handleCaseSelect}
      onPsuSelect={handlePsuSelect}
      onCoolingSelect={handleCoolingSelect}
      onStorageSelect={handleStorageSelect}
      />

      <PcViewer build={build} />

      <BuildSummary build={build} />
    </div>
  );
}

export default App;