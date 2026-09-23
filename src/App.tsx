import "./App.css"

import { ComponentSidebar } from "./components/ComponentSidebar/ComponentSidebar"
import { PcViewer } from "./components/PcViewer/PcViewer"
import { BuildSummary } from "./components/BuildSummary/BuildSummary"

function App() {
  return (
    <div className="app-layout">
      <ComponentSidebar />
      <PcViewer />
      <BuildSummary />
    </div>
  );
}

export default App