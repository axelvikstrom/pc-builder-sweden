import type { Cpu } from "../../types/cpu";

type BuildSummaryProps = {
  selectedCpu: Cpu | null;
};

export function BuildSummary({
  selectedCpu,
}: BuildSummaryProps) {
  const totalPrice = selectedCpu?.price ?? 0;

  return (
    <aside className="panel">
      <h2>Build Summary</h2>

      <div className="summary-list">
        <p>Case: -</p>
        <p>Motherboard: -</p>

        <p>
          CPU: {selectedCpu ? selectedCpu.name : "-"}
        </p>

        <p>GPU: -</p>
        <p>RAM: -</p>
        <p>Storage: -</p>
        <p>PSU: -</p>
        <p>Cooling: -</p>
      </div>

      <hr />

      <h3>Total: {totalPrice} kr</h3>
    </aside>
  );
}