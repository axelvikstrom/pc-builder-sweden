export type PcCase = {
    id: string;
    name: string;
    brand: string;

    widthMm: number;
    heightMm: number;
    depthMm: number;

    supportedMotherboardFormFactors: string[];
    maxGpuLength: number;
    maxCpuCoolerHeight: number;
    supportedRadiatorSizes: number[];

    price: number;
}