import { createContext, useContext, useState, ReactNode } from 'react';

interface UpgradeContextType {
  showUpgradeModal: boolean;
  setShowUpgradeModal: (value: boolean) => void;
  selectedPlan: 'monthly' | 'yearly';
  setSelectedPlan: (value: 'monthly' | 'yearly') => void;
}

const UpgradeContext = createContext<UpgradeContextType | undefined>(undefined);

export function UpgradeProvider({ children }: { children: ReactNode }) {
  const [showUpgradeModal, setShowUpgradeModal] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState<'monthly' | 'yearly'>('yearly');

  return (
    <UpgradeContext.Provider value={{ showUpgradeModal, setShowUpgradeModal, selectedPlan, setSelectedPlan }}>
      {children}
    </UpgradeContext.Provider>
  );
}

export function useUpgrade() {
  const context = useContext(UpgradeContext);
  if (!context) {
    throw new Error('useUpgrade must be used within UpgradeProvider');
  }
  return context;
}
