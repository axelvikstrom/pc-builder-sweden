import type { Build } from "../types/build";
import type { CompatibilityResult } from "./types";

export function checkStorage(
    build:Build
): CompatibilityResult [] {
    const results: CompatibilityResult [] = [];


    if (!build.storage || !build.motherboard) {
        return results;
    }

    if (
        build.storage.interface === "M2" &&
        build.motherboard.m2Slots > 0
    ) {
        results.push({
            status: "COMPATIBLE",
            message: `The motherboard support M.2 storage and hase ${build.motherboard.m2Slots} M.2 slots.`
        });
    }

    if (
        build.storage.interface === "M2" &&
        build.motherboard.m2Slots === 0
    ) {
        results.push({
            status: "INCOMPATIBLE",
            message: `THe selected storage uses M.2, but the motherboard has no M.2 slots.`
        });
    }

    if (
        build.storage.interface ==="SATA" &&
        build.motherboard.sataPorts > 0
    ) {
        results.push({
            status: "COMPATIBLE",
            message: `The selected storage uses SATA, but the motherboard has no SATA ports.`
        });
    }

    return results;
}