import type { Cpu } from "./cpu";
import type { Gpu } from "./gpu";
import type { Motherboard } from "./motherboard";
import type { Ram } from "./ram";
import type { PcCase } from "./case";
import type { Psu } from "./psu";
import type { Cooling } from "./cooling";
import type { Storage } from "./storage";

export type Build = {
    cpu: Cpu | null;
    gpu: Gpu | null;
    motherboard: Motherboard | null;
    ram: Ram | null;
    pcCase: PcCase | null;
    psu: Psu | null;
    cooling: Cooling | null;
    storage: Storage | null;
};