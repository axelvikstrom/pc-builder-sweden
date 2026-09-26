import type { Cpu } from "./cpu";
import type { Gpu } from "./gpu";
import type { Motherboard } from "./motherboard";
import type { Ram } from "./ram";

export type Build = {
    cpu: Cpu | null;
    gpu: Gpu | null;
    motherboard: Motherboard | null;
    ram: Ram | null;
};