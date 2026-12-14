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

import { isRamCompatibleWithMotherboard } from "./compatibility/ramMotherboard";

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

  function handleGpuSelect(gpu: Gpu) {
    setBuild((currentBuild) => ({
      ...currentBuild,
      gpu: gpu,
    }));
  }
  function handleMotherboardSelect(motherboard: Motherboard) {
    setBuild((currentBuild) => {
      const cpuStillFits =
        currentBuild.cpu?.socket === motherboard.socket;

      const ramStillFits =
        currentBuild.ram !== null &&
        isRamCompatibleWithMotherboard(currentBuild.ram, motherboard);

      return {
        ...currentBuild,
        motherboard,
        cpu: cpuStillFits ? currentBuild.cpu : null,
        ram: ramStillFits ? currentBuild.ram : null,
      };
    });
  }

  function handleRamSelect(ram: Ram) {
    setBuild((currentBuild) => ({
      ...currentBuild,
      ram: ram,
    }));
  }

  function handleCaseSelect(pcCase: PcCase) {
    setBuild((currentBuild) => {
      const motherboardStillFits =
        currentBuild.motherboard !== null &&
        pcCase.supportedMotherboardFormFactors.includes(
          currentBuild.motherboard.formFactor,
        );

      return {
        ...currentBuild,
        pcCase,
        motherboard: motherboardStillFits
          ? currentBuild.motherboard
          : null,
        cpu: motherboardStillFits ? currentBuild.cpu : null,
        ram: motherboardStillFits ? currentBuild.ram : null,
      };
    });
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
        selectedMotherboard={build.motherboard}
        selectedCase={build.pcCase}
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