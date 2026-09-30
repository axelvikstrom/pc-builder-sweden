import type { Build } from "../types/build";
import type { CompatibilityResult } from "./types";

export function checkPsuPower(
    build:Build
): CompatibilityResult[] {
    const resluts: CompatibilityResult [] = [];


    if(!build.psu) {
        return resluts;
    }

    const cpuPower = build.cpu?.power ?? 0;
    const gpuPower = build.gpu?.power ?? 0;
    const otherComponentsPower = 100;

    const estimatedPower =
    cpuPower + gpuPower + otherComponentsPower;

    const recommendedPower =
    Math.ceil(estimatedPower*1.25);

    if(build.psu.wattage < estimatedPower) {
        resluts.push({
            status:"INCOMPATIBLE",
            message: `Estimated system power usage is ${estimatedPower} W, but the selected PSU only provides ${build.psu.wattage} W.`
        });

    } else if (build.psu.wattage < recommendedPower) {
        resluts.push({
            status: "WARNING",
            message: `The selected PSU may have to little saftey margin. Estimated usage is ${estimatedPower} W. Around ${recommendedPower} W or more is recommended.`
        });

    } else {
        resluts.push({
            status:"COMPATIBLE",
            message: `The selected PSU provides enough power for the estimated ${estimatedPower} W system load.`
        });
    }

    return resluts;
}