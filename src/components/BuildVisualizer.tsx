import React from 'react';
import { useBuildStore } from '../store/buildStore';
import {
    Monitor, Cpu, CircuitBoard, HardDrive,
    Wind, Zap, AlertTriangle, CheckCircle
} from 'lucide-react';
import clsx from 'clsx';

export const BuildVisualizer: React.FC = () => {
    const { cpu, motherboard, ram, gpu, storage, psu, case: pcCase, compatibilityIssues, totalPrice } = useBuildStore();

    // Helper to check if a part is selected
    const build = { cpu, mobo: motherboard, ram, gpu, storage, psu, case: pcCase };

    return (
        <div className="h-full bg-slate-950 p-6 border-l border-slate-800 flex flex-col overflow-y-auto custom-scrollbar">
            <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                <Monitor className="w-5 h-5 text-blue-400" />
                Build Preview
            </h3>

            {/* Visualizer Container */}
            <div className="relative w-full h-[500px] bg-slate-900 rounded-xl border-4 border-slate-700 shadow-2xl overflow-hidden flex items-center justify-center p-4 mb-6 shrink-0">

                {/* Case Housing */}
                <div className={clsx(
                    "relative w-[300px] h-[450px] transition-all duration-500 rounded-lg flex flex-col p-4",
                    build.case ? "border-4 border-white/20 bg-slate-800/50" : "border-2 border-dashed border-slate-700"
                )}>

                    {/* Top Fans / AIO Area */}
                    <div className="h-12 w-full border-b border-white/5 mb-2 flex justify-center items-center">
                        <Wind className="text-slate-600 animate-spin" />
                    </div>

                    {/* Motherboard Area */}
                    <div className={clsx(
                        "flex-grow relative border-2 rounded transition-all duration-500 p-2 flex flex-col",
                        build.mobo ? "border-blue-500/50 bg-blue-900/20" : "border-dashed border-slate-700"
                    )}>
                        {build.mobo && (
                            <div className="absolute inset-0 flex items-center justify-center opacity-20 pointer-events-none">
                                <CircuitBoard size={150} />
                            </div>
                        )}

                        {/* CPU Socket */}
                        <div className="w-full flex justify-center mb-4 z-10">
                            <div className={clsx(
                                "w-20 h-20 border-2 rounded flex items-center justify-center transition-all",
                                build.cpu ? "border-green-400 bg-green-900/40" : "border-dashed border-slate-600"
                            )}>
                                {build.cpu ? <Cpu className="text-green-400" /> : <span className="text-[10px] text-slate-500">Socket</span>}
                            </div>
                        </div>

                        {/* RAM Slots */}
                        <div className="w-full flex justify-center gap-1 mb-4 z-10">
                            {[1, 2, 3, 4].map(i => (
                                <div key={i} className={clsx(
                                    "w-2 h-16 rounded-sm transition-all duration-300",
                                    build.ram ? "bg-yellow-400 shadow-[0_0_10px_rgba(250,204,21,0.5)]" : "bg-slate-700"
                                )} />
                            ))}
                        </div>

                        {/* GPU Slot */}
                        <div className="mt-auto w-full z-10">
                            <div className={clsx(
                                "w-full h-12 rounded flex items-center justify-center text-xs font-bold text-white transition-all",
                                build.gpu ? "bg-purple-600 shadow-[0_0_15px_rgba(147,51,234,0.5)]" : "border-2 border-dashed border-slate-600"
                            )}>
                                {build.gpu ? (build.gpu.chipset || build.gpu.name) : 'PCIe Slot'}
                            </div>
                        </div>
                    </div>

                    {/* PSU Shroud */}
                    <div className={clsx(
                        "mt-4 h-24 w-full rounded border-2 flex items-center justify-center z-10",
                        build.psu ? "border-orange-500 bg-slate-950" : "border-dashed border-slate-700"
                    )}>
                        {build.psu ? (
                            <div className="text-center">
                                <Zap className="mx-auto text-orange-500 mb-1" />
                                <span className="text-xs text-orange-500 font-mono">{build.psu.wattage}W</span>
                            </div>
                        ) : <span className="text-xs text-slate-600">PSU Bay</span>}
                    </div>
                </div>

                {/* Front Panel (Storage) */}
                <div className="absolute right-4 top-1/2 -translate-y-1/2 flex flex-col gap-2">
                    {build.storage && (
                        <div className="w-12 h-20 bg-cyan-900/80 border border-cyan-500 rounded flex items-center justify-center shadow-lg animate-pulse">
                            <HardDrive className="text-cyan-400" />
                        </div>
                    )}
                </div>

                <div className="absolute bottom-4 right-4 text-slate-500 text-xs font-mono">
                    Visualizer v2.5
                </div>
            </div>

            {/* Stats & Issues */}
            <div className="space-y-4">
                <div className="bg-slate-900 rounded-lg p-4 border border-slate-800">
                    <h3 className="text-slate-400 uppercase text-xs font-bold tracking-wider mb-4">System Compatibility</h3>
                    {compatibilityIssues.length > 0 ? (
                        <div className="space-y-3">
                            {compatibilityIssues.map((issue, i) => (
                                <div key={i} className="flex gap-3 p-3 bg-red-900/20 border border-red-900/50 rounded-lg text-red-200 text-sm">
                                    <AlertTriangle className="shrink-0" size={18} />
                                    {issue}
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="flex items-center gap-3 text-green-400 bg-green-900/20 border border-green-900/50 p-3 rounded-lg">
                            <CheckCircle size={18} />
                            <span className="text-sm font-medium">All parts are compatible</span>
                        </div>
                    )}

                    <div className="mt-4 pt-4 border-t border-slate-800 grid grid-cols-2 gap-4">
                        <div>
                            <span className="text-xs text-slate-500 block">Total Price</span>
                            <span className="text-xl font-bold text-green-400">${totalPrice.toLocaleString()}</span>
                        </div>
                        <div className="text-right">
                            <span className="text-xs text-slate-500 block">Parts Selected</span>
                            <span className="text-xl font-mono text-blue-400">{Object.values(build).filter(Boolean).length} / 7</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};
