import type { Build } from '../store/buildStore';

export const checkCompatibility = (build: Build): string[] => {
    const issues: string[] = [];

    // CPU + Mobo Socket
    if (build.cpu && build.motherboard) {
        if (build.cpu.socket !== build.motherboard.socket) {
            issues.push(`Incompatible Socket: CPU is ${build.cpu.socket} but Motherboard is ${build.motherboard.socket}.`);
        }
    }

    // Mobo + RAM Type
    if (build.motherboard && build.ram) {
        if (build.motherboard.memoryType !== build.ram.memoryType) {
            issues.push(`Incompatible RAM: Motherboard requires ${build.motherboard.memoryType} but RAM is ${build.ram.memoryType}.`);
        }
    }

    // Case + Mobo Form Factor
    if (build.case && build.motherboard) {
        // Case formFactor is array of supported types
        if (!build.case.formFactor.includes(build.motherboard.formFactor)) {
            issues.push(`Incompatible Form Factor: Case supports ${build.case.formFactor.join(', ')} but Motherboard is ${build.motherboard.formFactor}.`);
        }
    }

    // PSU Wattage
    if (build.psu) {
        let totalTdp = 0;
        if (build.cpu) totalTdp += build.cpu.tdp;
        if (build.gpu) totalTdp += build.gpu.tdp;
        // Add buffer for other components
        totalTdp += 100;

        if (build.psu.wattage < totalTdp) {
            issues.push(`Insufficient Power: Estimated usage is ${totalTdp}W but PSU is ${build.psu.wattage}W.`);
        }
    }

    // GPU Length + Case
    if (build.case && build.gpu) {
        if (build.case.maxGPULength < build.gpu.length) {
            issues.push(`GPU too long: GPU is ${build.gpu.length}mm but Case max is ${build.case.maxGPULength}mm.`);
        }
    }

    return issues;
};
