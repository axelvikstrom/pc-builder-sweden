export type CompatibilityStatus =
| 'COMPATIBLE'
| 'WARNING'
| 'INCOMPATIBLE';

export type CompatibilityResult = {
    status: CompatibilityStatus;
    message: string;
};