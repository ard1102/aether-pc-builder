export type PartType = 'CPU' | 'Motherboard' | 'RAM' | 'GPU' | 'Storage' | 'PSU' | 'Case';

export interface Part {
    id: string;
    name: string;
    price: number;
    image?: string;
    link?: string;
    brand?: string;
    type: PartType;
}

export interface CPU extends Part {
    type: 'CPU';
    socket: string;
    cores: number;
    baseClock: number; // GHz
    boostClock: number; // GHz
    tdp: number; // Watts
    integratedGraphics: boolean;
}

export interface Motherboard extends Part {
    type: 'Motherboard';
    socket: string;
    formFactor: 'ATX' | 'Micro-ATX' | 'Mini-ITX';
    chipset: string;
    memoryType: 'DDR4' | 'DDR5';
    memorySlots: number;
    maxMemory: number; // GB
}

export interface RAM extends Part {
    type: 'RAM';
    memoryType: 'DDR4' | 'DDR5';
    capacity: number; // GB (total kit)
    speed: number; // MHz
    modules: number; // Number of sticks
}

export interface GPU extends Part {
    type: 'GPU';
    chipset: string; // e.g., "RTX 4070"
    memory: number; // GB
    length: number; // mm
    tdp: number; // Watts
}

export interface Storage extends Part {
    type: 'Storage';
    storageType: 'NVMe SSD' | 'SATA SSD' | 'HDD';
    capacity: number; // GB
}

export interface PSU extends Part {
    type: 'PSU';
    wattage: number; // Watts
    efficiency: '80+ Bronze' | '80+ Gold' | '80+ Platinum' | '80+ Titanium';
    modular: 'Full' | 'Semi' | 'No';
}

export interface Case extends Part {
    type: 'Case';
    formFactor: ('ATX' | 'Micro-ATX' | 'Mini-ITX')[];
    maxGPULength: number; // mm
}

export type AnyPart = CPU | Motherboard | RAM | GPU | Storage | PSU | Case;
