import { useEffect, useState } from "react";

import {
  getCases,
  getMotherboards,
  getCpus,
  getRam,
  getGpus,
  getPsus,
  getCooling,
}
  from "../../services/componentApi";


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

  selectedMotherboard: Motherboard | null;
  selectedCase: PcCase | null;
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

  selectedMotherboard,
  selectedCase,

}: ComponentSidebarProps) {
  const [selectedCategory, setSelectedCategory] =
    useState<string | null>(null);

  const [caseOptions, setCaseOptions] =
    useState<PcCase[]>([]);

  useEffect(() => {
    getCases().then((loadedCases) => {
      setCaseOptions(loadedCases);
    });
  }, []);

  const [motherboardOptions, setMotherboardOptions] =
    useState<Motherboard[]>([]);

  useEffect(() => {
    getMotherboards(selectedCase?.id ?? null).then((loadedMotherboards) => {
      setMotherboardOptions(loadedMotherboards);
    });
  }, [selectedCase?.id]);

  const [cpuOptions, setCpuOptions] = useState<Cpu[]>([]);

  useEffect(() => {
    let cancelled = false;

    getCpus(selectedMotherboard?.id ?? null).then((loadedCpus) => {
      if (!cancelled) {
        setCpuOptions(loadedCpus);
      }
    });

    return () => {
      cancelled = true;
    };
  }, [selectedMotherboard?.id]);

  const [ramOptions, setRamOptions] = useState<Ram[]>([]);

  useEffect(() => {
    let cancelled = false;

    getRam(selectedMotherboard?.id ?? null).then((loadedRam) => {
      if (!cancelled) {
        setRamOptions(loadedRam);
      }
    });

    return () => {
      cancelled = true;
    };
  }, [selectedMotherboard?.id]);

  const [gpuOptions, setGpuOptions] = useState<Gpu[]>([]);

  useEffect(() => {
    let cancelled = false;

    getGpus().then((loadedGpus) => {
      if(!cancelled) {
        setGpuOptions(loadedGpus);
      }
    });
    return () => {
      cancelled = true;
    };
  }, []);

  const [psuOptions, setPsuOptions] = useState<Psu[]>([]);

  useEffect(() => {
    let cancelled = false;

    getPsus().then((loadedPsus) => {
      if(!cancelled) {
        setPsuOptions(loadedPsus);
      }
    });
    return () => {
      cancelled = true;
    }
  }, []);

  const [coolingOptions, setCoolingOptions] = useState<Cooling[]>([]);

  useEffect(() => {
    let cancelled = false;

    getCooling().then((loadedCooling) => {
      if (!cancelled) {
        setCoolingOptions(loadedCooling);
      }
    });

    return () => {
      cancelled = true;
    };
  }, []);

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

          {!selectedMotherboard ? (
            <p>Select a motherboard first to see compatible CPUs.</p>
          ) : cpuOptions.length === 0 ? (
            <p>No CPUs in the test data match this motherboard.</p>
          ) : (
            cpuOptions.map((cpu) => (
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
            ))
          )}
        </div>
      )}

      {selectedCategory === "GPU" && (
        <div className="product-list">
          <h3>Select GPU</h3>

          {gpuOptions.map((gpu) => (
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

          {!selectedCase ? (
            <p>Select a case first to see compatible motherboards.</p>
          ) : motherboardOptions.length === 0 ? (
            <p>No motherboards in the test data fit this case.</p>
          ) : (
            motherboardOptions.map((motherboard) => (
              <button
                key={motherboard.id}
                className="product-card"
                onClick={() => onMotherboardSelect(motherboard)}
              >
                <strong>{motherboard.name}</strong>
                <span>Socket: {motherboard.socket}</span>
                <span>Form factor: {motherboard.formFactor}</span>
                <span>{motherboard.ramType}</span>
                <span>{motherboard.price} kr</span>
              </button>
            ))
          )}
        </div>
      )}
      {selectedCategory === "RAM" && (
        <div className="product-list">
          <h3>Select RAM</h3>

          {!selectedMotherboard ? (
            <p>Select a motherboard first to see compatible RAM.</p>
          ) : ramOptions.length === 0 ? (
            <p>No compatible RAM kits were found.</p>
          ) : (
            ramOptions.map((ramKit) => (
              <button
                key={ramKit.id}
                className="product-card"
                onClick={() => onRamSelect(ramKit)}
              >
                <strong>{ramKit.name}</strong>
                <span>{ramKit.type}</span>
                <span>{ramKit.modules} modules</span>
                <span>{ramKit.totalCapacity} GB</span>
                <span>{ramKit.price} kr</span>
              </button>
            ))
          )}
        </div>
      )}

      {selectedCategory === "Case" && (
        <div className="product-list">
          <h3>Select Case</h3>

          {caseOptions.map((pcCase) => (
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

          {psuOptions.map((psu) => (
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

          {coolingOptions.map((cooler) => (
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