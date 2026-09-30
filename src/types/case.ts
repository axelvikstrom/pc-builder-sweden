export type PcCase = {
    id:string;
    name:string;
    brand:string;
    supportedMotherboardFormFactors:string[];
    maxGpuLength:number;
    maxCpuCoolerHeight:number;
    supportedRadiatorSizes: number[];
    price:number;
}