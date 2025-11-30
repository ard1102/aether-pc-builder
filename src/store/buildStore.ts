import { create } from 'zustand';
import type { Part, CPU, Motherboard, RAM, GPU, Storage, PSU, Case } from '../types';
import { checkCompatibility } from '../utils/compatibility';

export interface Build {
    cpu: CPU | null;
    motherboard: Motherboard | null;
    ram: RAM | null;
    gpu: GPU | null;
    storage: Storage | null;
    psu: PSU | null;
    case: Case | null;
}

interface BuildState extends Build {
    availableParts: Record<string, Part[]>;
    fetchParts: () => Promise<void>;
    setPart: (type: string, part: Part) => void;
    removePart: (type: string) => void;
    compatibilityIssues: string[];
    totalPrice: number;
}

export const useBuildStore = create<BuildState>((set) => ({
    cpu: null,
    motherboard: null,
    ram: null,
    gpu: null,
    storage: null,
    psu: null,
    case: null,
    availableParts: {
        CPU: [],
        Motherboard: [],
        RAM: [],
        GPU: [],
        Storage: [],
        PSU: [],
        Case: []
    },

    fetchParts: async () => {
        try {
            const response = await fetch('http://localhost:3000/api/parts');
            const data = await response.json();

            const grouped = data.reduce((acc: any, part: any) => {
                const type = part.type;
                if (!acc[type]) acc[type] = [];
                // Merge specs into the object to match Part interface if needed, 
                // but our seed script put specs in a 'specs' property. 
                // The Part interface expects properties like 'socket' at the top level for some types?
                // Let's check types.ts.
                // Yes, CPU has 'socket' at top level.
                // The DB returns { ...part, specs: { socket: 'AM5' } }
                // We need to flatten it.
                const flatPart = { ...part, ...part.specs };
                delete flatPart.specs;

                acc[type].push(flatPart);
                return acc;
            }, {
                CPU: [],
                Motherboard: [],
                RAM: [],
                GPU: [],
                Storage: [],
                PSU: [],
                Case: []
            });

            set({ availableParts: grouped });
        } catch (error) {
            console.error('Failed to fetch parts:', error);
        }
    },

    compatibilityIssues: [],
    totalPrice: 0,

    setPart: (type, part) => {
        set((state) => {
            // Map "Storage" to "storage" etc.
            const key = type.toLowerCase() as keyof Build;
            const newState = { ...state, [key]: part };

            // Calculate issues and price based on the NEW state (excluding functions)
            const buildOnly: Build = {
                cpu: newState.cpu,
                motherboard: newState.motherboard,
                ram: newState.ram,
                gpu: newState.gpu,
                storage: newState.storage,
                psu: newState.psu,
                case: newState.case,
            };

            const issues = checkCompatibility(buildOnly);
            const price = calculateTotal(buildOnly);

            return { ...newState, compatibilityIssues: issues, totalPrice: price };
        });
    },

    removePart: (type) => {
        set((state) => {
            const key = type.toLowerCase() as keyof Build;
            const newState = { ...state, [key]: null };

            const buildOnly: Build = {
                cpu: newState.cpu,
                motherboard: newState.motherboard,
                ram: newState.ram,
                gpu: newState.gpu,
                storage: newState.storage,
                psu: newState.psu,
                case: newState.case,
            };

            const issues = checkCompatibility(buildOnly);
            const price = calculateTotal(buildOnly);

            return { ...newState, compatibilityIssues: issues, totalPrice: price };
        });
    }
}));

const calculateTotal = (build: Build) => {
    let total = 0;
    if (build.cpu) total += build.cpu.price;
    if (build.motherboard) total += build.motherboard.price;
    if (build.ram) total += build.ram.price;
    if (build.gpu) total += build.gpu.price;
    if (build.storage) total += build.storage.price;
    if (build.psu) total += build.psu.price;
    if (build.case) total += build.case.price;
    return total;
};
