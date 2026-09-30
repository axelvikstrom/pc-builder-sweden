import type { Build } from "../types/build";
import type { CompatibilityResult } from "./types"

export function checkMotherboardCase(
    build: Build
): CompatibilityResult[] {
    const results: CompatibilityResult [] = [];

    if (!build.motherboard || !build.pcCase) {
        return results;
    }

    const isSupported =
    build.pcCase.supportedMotherboardFormFactors.includes(
        build.motherboard.formFactor
    );

    if(isSupported) {
        results.push({
            status: "COMPATIBLE",
            message: `The case supports ${build.motherboard.formFactor} motherboards.`
        });

    } else {
        results.push({
            status: "INCOMPATIBLE",
            message: `The selected motherboard uses ${build.motherboard.formFactor}, but the selected case does not support that form factor.`
        });
    }

    return results;
}