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

    return results;
}