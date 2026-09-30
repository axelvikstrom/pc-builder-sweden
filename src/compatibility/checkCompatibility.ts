import type { Build } from "../types/build";
import type { CompatibilityResult } from "./types";

import { checkCpuMotherboard } from "./cpuMotherboard";
import { checkRamMotherboard } from "./ramMotherboard.ts";
import { checkMotherboardCase } from "./motherboardCase";
import { checkPsuPower } from "./psuPower";
import { checkCooling } from "./cooling";
import { checkStorage } from "./storage";

export function checkCompatibility(
  build: Build
): CompatibilityResult[] {
  return [
    ...checkCpuMotherboard(build),
    ...checkRamMotherboard(build),
    ...checkMotherboardCase(build),
    ...checkPsuPower(build),
    ...checkCooling(build),
    ...checkStorage(build),
  ];
}