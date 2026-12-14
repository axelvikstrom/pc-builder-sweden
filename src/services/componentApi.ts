import cpuJson from "../data/cpus.json";
import gpuJson from "../data/gpus.json";
import motherboardJson from "../data/motherboards.json";
import ramJson from "../data/ram.json";
import caseJson from "../data/cases.json";
import psuJson from "../data/psus.json";
import coolingJson from "../data/cooling.json";
import storageJson from "../data/storage.json";

import type { Cpu } from "../types/cpu";
import type { Gpu } from "../types/gpu";
import type { Motherboard } from "../types/motherboard";
import type { Ram } from "../types/ram";
import type { PcCase } from "../types/case";
import type { Psu } from "../types/psu";
import type { Cooling } from "../types/cooling";
import type { Storage } from "../types/storage";

import { isRamCompatibleWithMotherboard } from "../compatibility/ramMotherboard";

const gpus = gpuJson as Gpu[];
const cpus = cpuJson as Cpu[];
const motherboards = motherboardJson as Motherboard[];
const ramkits = ramJson as Ram[];
const cases = caseJson as PcCase[];
const psus = psuJson as Psu[];
const coolingOptions = coolingJson as Cooling[];
const storageOptions = storageJson as Storage[];

export async function getCases(): Promise<PcCase[]> {
    return cases;
}

export async function getMotherboards(
    caseId: string | null,
): Promise<Motherboard[]> {
    if (!caseId) {
        return [];
    }

    const selectedCase = cases.find((pcCase) => pcCase.id === caseId);

    if (!selectedCase) {
        return [];
    }

    return motherboards.filter((motherboard) =>
        selectedCase.supportedMotherboardFormFactors.includes(
            motherboard.formFactor,
        ),
    );
}

export async function getCpus(
    motherboardId: string | null,
): Promise<Cpu[]> {
    if (!motherboardId) {
        return [];
    }

    const selectedMotherboard = motherboards.find(
        (motherboard) => motherboard.id === motherboardId,
    );

    if (!selectedMotherboard) {
        return [];
    }

    return cpus.filter(
        (cpu) => cpu.socket === selectedMotherboard.socket,
    );
}

export async function getRam(
    motherboardId: string | null,
): Promise<Ram[]> {
    if (!motherboardId) {
        return [];
    }

    const selectedMotherboard = motherboards.find(
        (motherboard) => motherboard.id === motherboardId,
    );

    if (!selectedMotherboard) {
        return [];
    }

    return ramkits.filter((ramKit) =>
        isRamCompatibleWithMotherboard(ramKit, selectedMotherboard),
    );
}

export async function getGpus(): Promise<Gpu[]> {
    return gpus;
}

export async function getPsus(): Promise<Psu[]> {
    return psus;
}

export async function getCooling(): Promise<Cooling[]> {
    return coolingOptions;
}

export async function getStorage(): Promise<Storage[]> {
    return storageOptions;
}