import { useState } from "react";
import "./App.css"

import { ComponentSidebar } from "./components/ComponentSidebar/ComponentSidebar"
import { PcViewer } from "./components/PcViewer/PcViewer"
import { BuildSummary } from "./components/BuildSummary/BuildSummary"

import type { Cpu } from "./types/cpu";

function App() 
{
  const [selectedCpu, setSelectedCpu] = useState<Cpu | null>(null);

  return (
    <div className="app-layout">
      <ComponentSidebar onCpuSelect={setSelectedCpu} />

      <PcViewer />

      <BuildSummary selectedCpu={selectedCpu} />
    </div>
  );
}

export default App;