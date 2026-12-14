import type { Build } from "../types/build"
import type { CompatibilityResult } from "./types"
import type { Motherboard } from "../types/motherboard";
import type { Ram } from "../types/ram";


export function isRamCompatibleWithMotherboard(
    ram: Ram,
    motherboard: Motherboard,
): boolean {
    return (
        ram.type === motherboard.ramType &&
        ram.modules <= motherboard.ramSlots &&
        ram.totalCapacity <= motherboard.maxRam
    );
}

export function checkRamMotherboard(
    build: Build
): CompatibilityResult[] {
    const results: CompatibilityResult[] = [];


    if (!build.ram || !build.motherboard) {
        return results;
    }

    if (build.ram.type === build.motherboard.ramType) {
        results.push({
            status:"COMPATIBLE",
            message:`RAM and Motherboard both use ${build.ram.type},`
        });

    } else {
        results.push({
            status: "INCOMPATIBLE",
            message: `The selected RAM requires ${build.ram.type}, but the motherboard supports ${build.motherboard.ramType}.`
        });
    } 


    if (build.ram.modules > build.motherboard.ramSlots) {
        results.push({
            status: "INCOMPATIBLE",
            message: `The selected RAM requires ${build.ram.modules} DIMM slots, but the motherboard only has ${build.motherboard.ramSlots}.`,
        });
    }

    if (build.ram.totalCapacity > build.motherboard.maxRam) {
        results.push({
            status: "INCOMPATIBLE",
            message: `The selected RAM has ${build.ram.totalCapacity} GB, but the motherboard supports a maximum of ${build.motherboard.maxRam} GB.`
        });
    }
    
    return results
}