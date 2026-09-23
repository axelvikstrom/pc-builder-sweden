import type { Cpu } from "./cpu";
import type { Gpu } from "./gpu";

export type Build = {
    cpu: Cpu | null;
    gpu: Gpu | null;
};