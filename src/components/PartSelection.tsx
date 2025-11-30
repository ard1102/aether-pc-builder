import React, { useMemo } from 'react';
import { useBuildStore } from '../store/buildStore';
import { cpus, motherboards, rams, gpus, storages, psus, cases } from '../data/parts';
import type { PartType, AnyPart, CPU, Motherboard } from '../types';
import clsx from 'clsx';
import { Check, Zap, AlertTriangle } from 'lucide-react';

interface PartSelectionProps {
    category: PartType;
    onNext: () => void;
}

export const PartSelection: React.FC<PartSelectionProps> = ({ category, onNext }) => {
    const { setPart, removePart, cpu, motherboard } = useBuildStore();
    // Access the specific part from the store based on category
    const storeKey = category === 'Case' ? 'case' : category.toLowerCase();
    // @ts-ignore - dynamic access to store
    const selectedPart = useBuildStore(state => state[storeKey]) as AnyPart | null;

    // Get parts for this category
    const allParts = useMemo(() => {
        switch (category) {
            case 'CPU': return cpus;
            case 'Motherboard': return motherboards;
            case 'RAM': return rams;
            case 'GPU': return gpus;
            case 'Storage': return storages;
            case 'PSU': return psus;
            case 'Case': return cases;
            default: return [];
        }
    }, [category]);

    // Filter parts based on compatibility
    const availableParts = useMemo(() => {
        let parts = allParts;

        // Filter Motherboards based on CPU
        if (category === 'Motherboard' && cpu) {
            parts = (parts as Motherboard[]).filter(p => p.socket === cpu.socket);
        }
        // Filter CPU based on Motherboard
        if (category === 'CPU' && motherboard) {
            parts = (parts as CPU[]).filter(p => p.socket === motherboard.socket);
        }

        return parts;
    }, [category, allParts, cpu, motherboard]);

    const handleSelect = (part: AnyPart) => {
        if (selectedPart?.id === part.id) {
            removePart(category);
        } else {
            setPart(category, part);
        }
    };

    return (
        <div className="flex flex-col h-full">
            <div className="flex-1 overflow-y-auto p-6 custom-scrollbar">
                <div className="max-w-4xl mx-auto">
                    <div className="mb-6">
                        <h2 className="text-2xl font-bold text-white">Select {category}</h2>
                        <p className="text-slate-400 text-sm mt-1">
                            {category === 'Motherboard' && cpu
                                ? `Showing compatible motherboards for ${cpu.socket}`
                                : category === 'CPU' && motherboard
                                    ? `Showing compatible CPUs for ${motherboard.socket}`
                                    : 'Choose your component'}
                        </p>
                    </div>

                    <div className="grid grid-cols-1 gap-3">
                        {availableParts.length === 0 ? (
                            <div className="text-center py-12 text-slate-500 bg-slate-900/50 rounded-xl border border-dashed border-slate-800">
                                <AlertTriangle className="mx-auto mb-2 text-yellow-500" />
                                <p>No compatible parts found for your current selection.</p>
                            </div>
                        ) : (
                            availableParts.map((part) => {
                                const isSelected = selectedPart?.id === part.id;

                                return (
                                    <div
                                        key={part.id}
                                        onClick={() => handleSelect(part as AnyPart)}
                                        className={clsx(
                                            "p-4 rounded-xl border-2 cursor-pointer transition-all duration-200 flex items-center justify-between group",
                                            isSelected
                                                ? "border-blue-500 bg-blue-500/10 shadow-[0_0_20px_rgba(59,130,246,0.15)]"
                                                : "border-slate-800 bg-slate-800/50 hover:border-slate-600 hover:bg-slate-800"
                                        )}
                                    >
                                        <div className="flex items-center gap-4">
                                            <div className={clsx(
                                                "w-12 h-12 rounded-lg flex items-center justify-center text-xl font-bold transition-colors",
                                                isSelected ? "bg-blue-500 text-white" : "bg-slate-900 text-slate-600"
                                            )}>
                                                {part.brand ? part.brand[0] : part.name[0]}
                                            </div>
                                            <div>
                                                <h3 className="font-bold text-slate-100 group-hover:text-blue-400 transition-colors">{part.name}</h3>
                                                <div className="flex gap-3 text-xs text-slate-400 mt-1">
                                                    {'socket' in part && <span className="bg-slate-900 px-2 py-0.5 rounded text-slate-300">{part.socket}</span>}
                                                    {'wattage' in part && <span className="flex items-center gap-1"><Zap size={10} /> {part.wattage}W</span>}
                                                    {'tdp' in part && <span className="flex items-center gap-1"><Zap size={10} /> {part.tdp}W</span>}
                                                    {'memoryType' in part && <span>{part.memoryType}</span>}
                                                    {'capacity' in part && <span>{part.capacity}GB</span>}
                                                </div>
                                            </div>
                                        </div>
                                        <div className="text-right">
                                            <div className="text-lg font-bold text-green-400">${part.price}</div>
                                            <div className="text-[10px] text-slate-500">US Market</div>
                                        </div>
                                    </div>
                                );
                            })
                        )}
                    </div>
                </div>
            </div>

            {/* Footer Actions */}
            <div className="p-4 bg-slate-950/80 backdrop-blur-md border-t border-slate-800 flex justify-end items-center gap-4 z-10 shrink-0">
                <div className="mr-auto px-8 hidden sm:block">
                    {selectedPart && (
                        <span className="text-slate-300">Selected: <span className="text-white font-bold">{selectedPart.name}</span></span>
                    )}
                </div>
                <button
                    onClick={onNext}
                    disabled={!selectedPart}
                    className="px-8 py-3 bg-blue-600 hover:bg-blue-500 disabled:bg-slate-800 disabled:text-slate-500 text-white rounded-lg font-bold transition-all shadow-lg shadow-blue-600/20 flex items-center gap-2"
                >
                    {category === 'Case' ? 'Finish Build' : 'Next Step'}
                </button>
            </div>
        </div>
    );
};
