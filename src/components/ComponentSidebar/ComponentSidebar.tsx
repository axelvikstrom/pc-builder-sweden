import { useState } from "react";

import cpus from "../../data/cpus.json";
import type { Cpu } from "../../types/cpu";

type ComponentSidebarProps = {
  onCpuSelect: (cpu: Cpu) => void;
};

export function ComponentSidebar({
  onCpuSelect,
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
    </aside>
  );
}