import React from 'react';
import { useBuildStore } from '../store/buildStore';
import {
    CheckCircle, AlertTriangle, ExternalLink,
    Cpu, CircuitBoard, MemoryStick, Monitor, HardDrive, Zap, Box
} from 'lucide-react';

export const Summary: React.FC = () => {
    const { cpu, motherboard, ram, gpu, storage, psu, case: pcCase, compatibilityIssues, totalPrice } = useBuildStore();

    const parts = [
        { id: 'cpu', label: 'CPU', item: cpu, icon: <Cpu className="w-6 h-6" /> },
        { id: 'mobo', label: 'Motherboard', item: motherboard, icon: <CircuitBoard className="w-6 h-6" /> },
        { id: 'ram', label: 'RAM', item: ram, icon: <MemoryStick className="w-6 h-6" /> },
        { id: 'gpu', label: 'GPU', item: gpu, icon: <Monitor className="w-6 h-6" /> },
        { id: 'storage', label: 'Storage', item: storage, icon: <HardDrive className="w-6 h-6" /> },
        { id: 'psu', label: 'Power Supply', item: psu, icon: <Zap className="w-6 h-6" /> },
        { id: 'case', label: 'Case', item: pcCase, icon: <Box className="w-6 h-6" /> },
    ];

    return (
        <div className="flex flex-col h-full animate-fade-in">
            <div className="flex-1 overflow-y-auto p-8 custom-scrollbar">
                <div className="max-w-4xl mx-auto">
                    <div className="text-center mb-12">
                        <div className="inline-block p-4 bg-green-500/10 rounded-full mb-4">
                            <CheckCircle className="w-12 h-12 text-green-500" />
                        </div>
                        <h1 className="text-4xl font-bold mb-2 text-white">Your Build is Complete!</h1>
                        <p className="text-slate-400">Here is your configuration with links to purchase from major US retailers.</p>
                    </div>

                    {compatibilityIssues.length > 0 && (
                        <div className="bg-red-500/10 border border-red-500 rounded-xl p-6 mb-8">
                            <h3 className="text-xl font-bold text-red-400 mb-4 flex items-center gap-2">
                                <AlertTriangle />
                                Compatibility Issues Found
                            </h3>
                            <ul className="space-y-2">
                                {compatibilityIssues.map((issue, i) => (
                                    <li key={i} className="text-red-200 flex items-start gap-2">
                                        <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-red-400 shrink-0" />
                                        {issue}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    )}

                    <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-2xl">
                        <div className="grid grid-cols-1 md:grid-cols-12 border-b border-slate-800 bg-slate-950/50 p-4 text-xs uppercase font-bold text-slate-500 tracking-wider hidden md:grid">
                            <div className="md:col-span-6">Component</div>
                            <div className="md:col-span-2 text-right">Price</div>
                            <div className="md:col-span-4 text-center">Buy Now</div>
                        </div>

                        {parts.map(({ id, label, item, icon }) => {
                            if (!item) return null;

                            return (
                                <div key={id} className="grid grid-cols-1 md:grid-cols-12 p-6 border-b border-slate-800 items-center gap-4 hover:bg-slate-800/30 transition-colors">
                                    <div className="md:col-span-6 flex items-center gap-4">
                                        <div className="p-3 bg-slate-800 rounded-lg text-slate-400">
                                            {icon}
                                        </div>
                                        <div>
                                            <div className="text-xs text-blue-400 font-bold uppercase mb-1">{label}</div>
                                            <div className="font-bold text-lg text-white">{item.name}</div>
                                            <div className="text-xs text-slate-500 mt-1">
                                                {item.brand}
                                                {/* Add specific details based on type if needed */}
                                            </div>
                                        </div>
                                    </div>
                                    <div className="md:col-span-2 md:text-right font-mono text-green-400 font-bold text-xl">
                                        ${item.price}
                                    </div>
                                    <div className="md:col-span-4 flex justify-end gap-2">
                                        <a
                                            href={`https://www.amazon.com/s?k=${encodeURIComponent(item.name)}`}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="flex-1 bg-[#232f3e] hover:bg-[#37475a] text-white py-2 px-3 rounded text-sm font-bold flex items-center justify-center gap-2 transition-colors border border-slate-700"
                                        >
                                            Amazon <ExternalLink size={12} />
                                        </a>
                                        <a
                                            href={`https://www.microcenter.com/search/search_results.aspx?Ntt=${encodeURIComponent(item.name)}`}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="flex-1 bg-[#C01F3B] hover:bg-[#a01a31] text-white py-2 px-3 rounded text-sm font-bold flex items-center justify-center gap-2 transition-colors"
                                        >
                                            MicroCenter <ExternalLink size={12} />
                                        </a>
                                    </div>
                                </div>
                            )
                        })}

                        <div className="p-8 bg-slate-950 flex justify-end items-center">
                            <div className="text-right">
                                <span className="block text-sm text-slate-500 mb-1">Total Estimated Cost</span>
                                <span className="text-4xl font-bold text-white">${totalPrice.toLocaleString()}</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};
