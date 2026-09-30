import type { Build } from "../types/build";
import type { CompatibilityResult } from "./types";

export function checkCpuMotherboard(
    build:Build
): CompatibilityResult[] {
    const results: CompatibilityResult[] = [];

    if (!build.cpu || !build.motherboard) {
        return results;
    }

    if (build.cpu.socket === build.motherboard.socket) {
        results.push({
            status: "COMPATIBLE",
            message: `CPU and motherboard Both use ${build.cpu.socket}.`
        });
    } else {
        results.push({
            status: "INCOMPATIBLE",
            message: `The selected CPU requires ${build.cpu.socket}, but the motherboard uses ${build.motherboard.socket}.`
        });
    }


    return results;
}
