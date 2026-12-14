import type { Build } from "../../types/build";
import { checkCompatibility } from "../../compatibility/checkCompatibility";

type BuildSummaryProps = {
  build: Build;
};

export function BuildSummary({
  build,
}: BuildSummaryProps) {
  const totalPrice =
    (build.cpu?.price ?? 0) +
    (build.gpu?.price ?? 0) +
    (build.motherboard?.price ?? 0) +
    (build.ram?.price ?? 0) +
    (build.pcCase?.price ?? 0) +
    (build.psu?.price ?? 0) +
    (build.cooling?.price ?? 0) +
    (build.storage?.price ?? 0);

  const compatibilityResults = checkCompatibility(build);

  const estimatedPower =
    (build.cpu?.power ?? 0) +
    (build.gpu?.power ?? 0) +
    100;

  return (
    <aside className="panel">
      <h2>Build Summary</h2>

      <div className="summary-list">
        <p>Case: {build.pcCase ? build.pcCase.name : "-"}</p>

        <p>
          CPU: {build.cpu ? build.cpu.name : "-"}
        </p>

        <p>
          GPU: {build.gpu ? build.gpu.name : "-"}
        </p>

        <p>
          Motherboard: {build.motherboard ? build.motherboard.name : "-"}
        </p>

        <p>
          RAM: {build.ram ? build.ram.name : "-"}
        </p>

        <p>
          Storage: {build.storage ? build.storage.name : "-"}
        </p>

        <p>
          PSU: {build.psu ? build.psu.name : "-"}
        </p>

        <p>
          Cooling: - {build.cooling ? build.cooling.name : "-"}
        </p>
      </div>

      <hr />

      <h3>Total: {totalPrice} kr</h3>

      <p>Estimated Power: {estimatedPower}W</p>

      <hr />

      <h3>Compatibility</h3>

      {compatibilityResults.length === 0 && (
        <p>Select more components to check compatibility.</p>
      )}

      {compatibilityResults.map((result, index) => (
        <div
          key={index}
          className={`compatibility-result ${result.status.toLowerCase()}`}
        >
          <strong></strong>
          <p>{result.message}</p>
        </div>
      ))}
    </aside>
  );
}