import type { Build } from '../types/build';

export type CompatibilityStatus =
| 'COMPATIBLE'
| 'WARNING'
| 'INCOMPATIBLE';

export type CompatibilityResult = {
    status: CompatibilityStatus;
    message: string;
};

export function checkCompatibility(
build: Build
): CompatibilityResult[] {
    const results: CompatibilityResult[] = [];

    if (build.cpu && build.motherboard) {
        if (build.cpu.socket === build.motherboard.socket) {
            results.push({
                status: 'COMPATIBLE',
                message: `CPU and motherboard both use ${build.cpu.socket}.`,
            });
        } else {
            results.push({
                status: 'INCOMPATIBLE',
                message: `The selected CPU requires ${build.cpu.socket}, but the motherboard uses ${build.motherboard.socket}.`,
            });
        }
    }
    if (build.ram && build.motherboard) {
        if (build.ram.type === build.motherboard.ramType) {
            results.push({
                status: 'COMPATIBLE',
                message: `RAM and motherboard both use ${build.ram.type}.`,
            });
        } else {
            results.push({
                status: 'INCOMPATIBLE',
                message: `The selected RAM uses ${build.ram.type}, but the motherboard supports ${build.motherboard.ramType}.`,
            })
        }
        if (build.ram.modules > build.motherboard.ramSlots) {
            results.push({
                status: 'INCOMPATIBLE',
                message: `The selected RAM requires ${build.ram.modules} DIMM slots, but the motherboard only has ${build.motherboard.ramSlots}.`,
            })
        }
        if (build.ram.totalCapacity > build.motherboard.maxRam) {
            results.push ({
                status: 'INCOMPATIBLE',
                message: `The selected RAM has ${build.ram.totalCapacity} GB, but the motherboard only supports up to ${build.motherboard.maxRam} GB.`,
            })
        }
        
    }

    if (build.motherboard && build.pcCase) {
        const isSupported =
            build.pcCase.supportedMotherboardFormFactors.includes( 
                build.motherboard.formFactor
            );

        if (isSupported) {
            results.push({
                status: "COMPATIBLE",
                message: `The case supports ${build.motherboard.formFactor} motherboards.`,
            });
        } else {
            results.push({
                status: "INCOMPATIBLE",
                message: `The selected motherboard uses ${build.motherboard.formFactor}, but the selected case does not support that form factor.`,
            });
        }
    }   

    return results;
}