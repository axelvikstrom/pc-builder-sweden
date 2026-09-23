import type { Build } from "../../types/build";

type BuildSummaryProps = {
  build: Build;
};

export function BuildSummary({
  build,
}: BuildSummaryProps) {
  const totalPrice = 
  (build.cpu?.price ?? 0) +
  (build.gpu?.price ?? 0) +
  (build.motherboard?.price ?? 0);

  return (
    <aside className="panel">
      <h2>Build Summary</h2>

      <div className="summary-list">
        <p>Case: -</p>
        <p>Motherboard: -</p>

        <p>
          CPU: {build.cpu ? build.cpu.name : "-"}
        </p>

        <p>
            GPU: {build.gpu ? build.gpu.name : "-"}
        </p>

        <p>
            Motherboard: {build.motherboard ? build.motherboard.name: "-"}
        </p>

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