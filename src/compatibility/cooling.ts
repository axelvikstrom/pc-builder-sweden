import type { Build } from "../types/build";
import type { CompatibilityResult } from "./types";

export function checkCooling(
    build:Build
): CompatibilityResult[] {
    const results: CompatibilityResult [] = [];

    if (build.cooling && build.cpu) {
        const supportsCpuSocket =
        build.cooling.supportedSockets.includes(
            build.cpu.socket
        );

        if (supportsCpuSocket) {
            results.push({
                status: "COMPATIBLE",
                message: `The selected cooler supports the CPU socket ${build.cpu.socket}.`
            });
        } else {
            results.push({
                status: "INCOMPATIBLE",
                message: `The selected cooler does not support the CPU socket ${build.cpu.socket}.`
            });
        }
    }

    if (
        build.cooling &&
        build.pcCase &&
        build.cooling.type ==="Air" &&
        build.cooling.height !== null
    ) {
        if (
            build.cooling.height <=
            build.pcCase.maxCpuCoolerHeight
        ) {
            results.push({
                status: "COMPATIBLE",
                message: `The cooler height of ${build.cooling.height} mm fits within the case limit of ${build.pcCase.maxCpuCoolerHeight} mm.`
            });
        }
    }

    if (
        build.cooling &&
        build.pcCase &&
        build.cooling.type ==="AIO" &&
        build.cooling.radiatorSize !== null
    ) {
        const radiatorSupported =
        build.pcCase.supportedRadiatorSizes.includes(
            build.cooling.radiatorSize
        );

        if (radiatorSupported) {
            results.push ({
                status: "COMPATIBLE",
                message: `The case supports the selected ${build.cooling.radiatorSize} mm radiator.`
            });
        } else {
            results.push({
                status: "INCOMPATIBLE",
                message: `The selected cooler uses a ${build.cooling.radiatorSize} mm radiator, but the case does not support that radiator size.`
            });
        }
    }

    return results;
}