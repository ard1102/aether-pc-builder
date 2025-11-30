import React from 'react';
import { CheckCircle2 } from 'lucide-react';
import clsx from 'clsx';

interface WizardLayoutProps {
    steps: string[];
    currentStep: number;
    onStepChange: (step: number) => void;
    children: React.ReactNode;
}

export const WizardLayout: React.FC<WizardLayoutProps> = ({ steps, currentStep, onStepChange, children }) => {
    return (
        <div className="flex flex-col h-full">
            {/* Steps Navigation */}
            <div className="w-full bg-slate-900 border-b border-slate-800 p-4 overflow-x-auto">
                <div className="flex items-center justify-between min-w-max mx-auto max-w-5xl px-4">
                    {steps.map((step, index) => {
                        const isCompleted = index < currentStep;
                        const isCurrent = index === currentStep;

                        return (
                            <div key={step} className="flex items-center">
                                <button
                                    onClick={() => index <= currentStep && onStepChange(index)} // Allow going back
                                    disabled={index > currentStep}
                                    className={clsx(
                                        "flex items-center gap-2 px-3 py-2 rounded-lg transition-colors",
                                        isCurrent ? "bg-blue-600 text-white" : "text-slate-400",
                                        isCompleted && "text-blue-400 hover:text-blue-300",
                                        index > currentStep && "opacity-50 cursor-not-allowed"
                                    )}
                                >
                                    {isCompleted ? (
                                        <CheckCircle2 className="w-5 h-5" />
                                    ) : (
                                        <div className={clsx(
                                            "w-5 h-5 rounded-full border-2 flex items-center justify-center text-xs font-bold",
                                            isCurrent ? "border-white" : "border-slate-600"
                                        )}>
                                            {index + 1}
                                        </div>
                                    )}
                                    <span className="font-medium whitespace-nowrap">{step}</span>
                                </button>
                                {index < steps.length - 1 && (
                                    <div className="w-8 h-0.5 bg-slate-800 mx-2" />
                                )}
                            </div>
                        );
                    })}
                </div>
            </div>

            {/* Content Area */}
            <div className="flex-1 overflow-hidden relative">
                {children}
            </div>
        </div>
    );
};
