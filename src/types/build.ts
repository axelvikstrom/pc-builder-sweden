import type { Cpu } from "./cpu";
import type { Gpu } from "./gpu";
import type { Motherboard } from "./motherboard";
import type { Ram } from "./ram";
import type { PcCase } from "./case";
import type { Psu } from "./psu";

export type Build = {
    cpu: Cpu | null;
    gpu: Gpu | null;
    motherboard: Motherboard | null;
    ram: Ram | null;
    pcCase: PcCase | null;
    psu: Psu | null;
};