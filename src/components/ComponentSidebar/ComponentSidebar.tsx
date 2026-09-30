import { useState } from "react";

import cpus from "../../data/cpus.json";
import gpus from "../../data/gpus.json";
import motherboards from "../../data/motherboards.json";
import ram from "../../data/ram.json";
import cases from "../../data/cases.json";
import psus from "../../data/psus.json";
import cooling from "../../data/cooling.json";
import storage from "../../data/storage.json";

import type { Cpu } from "../../types/cpu";
import type { Gpu } from "../../types/gpu";
import type { Motherboard } from "../../types/motherboard";
import type { Ram } from "../../types/ram";
import type { PcCase } from "../../types/case";
import type { Psu } from "../../types/psu";
import type { Cooling } from "../../types/cooling";
import type { Storage } from "../../types/storage";



type ComponentSidebarProps = {
  onCpuSelect: (cpu: Cpu) => void;
  onGpuSelect: (gpu: Gpu) => void;
  onMotherboardSelect: (motherboard: Motherboard) => void;
  onRamSelect: (ram: Ram) => void;
  onCaseSelect: (pcCase: PcCase) => void;
  onPsuSelect: (psu: Psu) => void;
  onCoolingSelect: (cooling: Cooling) => void;
  onStorageSelect: (storage: Storage) => void;
};

export function ComponentSidebar({
  onCpuSelect,
  onGpuSelect,
  onMotherboardSelect,
  onRamSelect,
  onCaseSelect,
  onPsuSelect,
  onCoolingSelect,
  onStorageSelect,
}: ComponentSidebarProps) {
  const [selectedCategory, setSelectedCategory] =
    useState<string | null>(null);

  const categories = [
    "Case",
    "Motherboard",
    "CPU",
    "GPU",
    "RAM",
    "Storage",
    "PSU",
    "Cooling",
  ];

  return (
    <aside className="panel">
      <h2>Components</h2>

      <div className="component-list">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => setSelectedCategory(category)}
          >
            {category}
          </button>
        ))}
      </div>

      {selectedCategory === "CPU" && (
        <div className="product-list">
          <h3>Select CPU</h3>

          {(cpus as Cpu[]).map((cpu) => (
            <button
              key={cpu.id}
              className="product-card"
              onClick={() => onCpuSelect(cpu)}
            >
              <strong>{cpu.name}</strong>
              <span>{cpu.socket}</span>
              <span>{cpu.cores} cores</span>
              <span>{cpu.price} kr</span>
            </button>
          ))}
        </div>
      )}

      {selectedCategory === "GPU" && (
        <div className="product-list">
          <h3>Select GPU</h3>

          {(gpus as Gpu[]).map((gpu) => (
            <button
              key={gpu.id}
              className="product-card"
              onClick={() => onGpuSelect(gpu)}
            >
              <strong>{gpu.name}</strong>
              <span>{gpu.vram}</span>
              <span>{gpu.power} cores</span>
              <span>{gpu.price} kr</span>
            </button>
          ))}
        </div>

      )}
      {selectedCategory === "Motherboard" && (
        <div className="product-list">
          <h3>Select Motherboard</h3>

          {(motherboards as Motherboard[]).map((motherboard) => 
            <button
              key={motherboard.id}
              className="product-card"
              onClick={() => onMotherboardSelect(motherboard)}
            >
              <strong>{motherboard.name}</strong>
              <span>{motherboard.socket}</span>
              <span>{motherboard.formFactor} cores</span>
              <span>{motherboard.ramType}</span>
              <span>{motherboard.price} kr</span>
            </button>
          )}
        </div>
      )}
      {selectedCategory === "RAM" && (
        <div className="product-list">
          <h3>Select RAM</h3>

          {(ram as Ram[]).map((ram) => (
            <button
              key={ram.id}
              className="product-card"
              onClick={() => onRamSelect(ram)}
            >
              <strong>{ram.name}</strong>
              <span>{ram.type}</span>
              <span>{ram.modules} modules</span>
              <span>{ram.totalCapacity} GB</span>
              <span>{ram.price} kr</span>
            </button>
          ))}
        </div>
      )}

      {selectedCategory === "Case" && (
        <div className="product-list">
          <h3>Select Case</h3>

          {(cases as PcCase[]).map((pcCase) => (
            <button
              key={pcCase.id}
              className="product-card"
              onClick={() => onCaseSelect(pcCase)}
      >
              <strong>{pcCase.name}</strong>

              <span>
              Supports:{" "}
              {pcCase.supportedMotherboardFormFactors.join(", ")}
              </span>

              <span>
              Max GPU length: {pcCase.maxGpuLength} mm
              </span>

              <span>{pcCase.price} kr</span>
              </button>
          ))}
        </div>
      )}

      {selectedCategory === "PSU" && (
        <div className="product-list">
          <h3>Select PSU</h3>

          {(psus as Psu[]).map((psu) => (
            <button
              key={psu.id}
              className="product-card"
              onClick={() => onPsuSelect(psu)}
            >
              <strong>{psu.name}</strong>
              <span>{psu.wattage} W</span>
              <span>{psu.efficiency}</span>
              <span>{psu.price} kr</span>
            </button>
          ))}
        </div>
      )}

      {selectedCategory === "Cooling" && (
        <div className="product-list">
          <h3>Select Cooling</h3>

          {(cooling as Cooling[]).map((cooler) => (
            <button
              key={cooler.id}
              className="product-card"
              onClick={() => onCoolingSelect(cooler)}
            >
              <strong>{cooler.name}</strong>
              <span>{cooler.type}</span>
              <span>
                Supports: {cooler.supportedSockets.join(", ")}
              </span>

              {cooler.height && <span>Height: {cooler.height} mm</span>}

              {cooler.radiatorSize && (
                <span>Radiator Size: {cooler.radiatorSize} mm</span>
              )}

              <span>{cooler.price}</span>
            </button>
          ))}
        </div>
      )}

      {selectedCategory === "Storage" && (
        <div className="product-list">
          <h3>Select Storage</h3>

          {(storage as Storage[]).map((drive) => (
            <button
            key={drive.id}
            className="product-card"
            onClick={() => onStorageSelect(drive)}
            >
              <strong>{drive.name}</strong>
              <span>{drive.interface}</span>
              <span>{drive.capacity} GB</span>
              <span>{drive.price} kr</span>
            </button>
          
        ))}
        </div>
      )}

      
    </aside>
  );
}