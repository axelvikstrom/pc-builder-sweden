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
    
    if (build.psu) {
        const cpuPower = build.cpu?.power ?? 0;
        const gpuPower = build.gpu?.power ?? 0;

        const otherComponentsPower = 100;

        const estimatedPower =
        cpuPower +
        gpuPower +
        otherComponentsPower;

        const recommendedPower =
        Math.ceil(estimatedPower * 1.25);

        if (build.psu.wattage < estimatedPower) {
            results.push({
                status: 'INCOMPATIBLE',
                message: `The selected PSU (${build.psu.wattage}W) is not sufficient for the estimated power consumption (${estimatedPower}W).`,
            });
        } else if (build.psu.wattage < recommendedPower) {
            results.push({
                status: 'WARNING',
                message: `The selected PSU may have too little saftey margin. Estimated usage is ${estimatedPower}W, but the recommended wattage is ${recommendedPower}W.`,
            });
        } else {
            results.push ({
                status: 'COMPATIBLE',
                message: `The selected PSU provides enough power for the estimated ${estimatedPower}W system load.`,
            })
        }
    }

    if (build.cooling && build.cpu) {
        const supportCpuSocket =
            build.cooling.supportedSockets.includes(
                build.cpu.socket
            );

        if (supportCpuSocket) {
            results.push({
                status: 'COMPATIBLE',
                message: `The selected cooler supports the CPU socket ${build.cpu.socket}.`,
            });
        } else {
            results.push({
                status: 'INCOMPATIBLE',
                message: `The selected cooler does not support the CPU socket ${build.cpu.socket}.`,
            });
        }
    }

    if (
        build.cooling &&
        build.pcCase &&
        build.cooling.type === "Air" &&
        build.cooling.height !== null
    ) {
        if(
            build.cooling.height <=
            build.pcCase.maxCpuCoolerHeight
        ) {
            results.push({
                status: "COMPATIBLE",
                message: `The cooler height of ${build.cooling.height} mm fits within the case's maximum CPU cooler height of ${build.pcCase.maxCpuCoolerHeight} mm.`,
            });
        } else {
            results.push({
                status: "INCOMPATIBLE",
                message: `The cooler is ${build.cooling.height} mm tall, but the case only supports CPU coolers up to ${build.pcCase.maxCpuCoolerHeight} mm.`,
            })
        }
    }

    if (
        build.cooling &&
        build.pcCase &&
        build.cooling.type === "AIO" &&
        build.cooling.radiatorSize !== null
    ) {
        const radiatorSupported =
        build.pcCase.supportedRadiatorSizes.includes(
            build.cooling.radiatorSize
        );

        if (radiatorSupported) {
            results.push({
                status: "COMPATIBLE",
                message: `The case supports the selected ${build.cooling.radiatorSize} mm radiator.`,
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