import { useState, useEffect } from 'react';
import { WizardLayout } from './components/WizardLayout';
import { PartSelection } from './components/PartSelection';
import { BuildVisualizer } from './components/BuildVisualizer';
import { Summary } from './components/Summary';
import { useBuildStore } from './store/buildStore';
import type { PartType } from './types';

const STEPS: (PartType | 'Summary')[] = [
  'CPU',
  'Motherboard',
  'RAM',
  'GPU',
  'Storage',
  'PSU',
  'Case',
  'Summary'
];

function App() {
  const [currentStep, setCurrentStep] = useState(0);
  const fetchParts = useBuildStore(state => state.fetchParts);

  useEffect(() => {
    fetchParts();
  }, [fetchParts]);

  const handleNext = () => {
    if (currentStep < STEPS.length - 1) {
      setCurrentStep(prev => prev + 1);
    }
  };

  const currentStepName = STEPS[currentStep];

  return (
    <div className="flex h-screen bg-slate-950 text-slate-100 overflow-hidden font-sans">
      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 relative z-0">
        <WizardLayout
          steps={STEPS}
          currentStep={currentStep}
          onStepChange={setCurrentStep}
        >
          {currentStepName === 'Summary' ? (
            <Summary />
          ) : (
            <PartSelection
              category={currentStepName as PartType}
              onNext={handleNext}
            />
          )}
        </WizardLayout>
      </div>

      {/* Right Sidebar (Visualizer) */}
      <div className="hidden lg:block w-96 border-l border-slate-800 bg-slate-950 z-10 shadow-2xl">
        <BuildVisualizer />
      </div>
    </div>
  );
}

export default App;
