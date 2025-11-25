import React, { createContext, useContext, useState } from 'react';
import type { ReactNode } from 'react';
import type { BudgetPosition, BudgetData } from '../types/budget';

interface BudgetContextType {
  budgetData: BudgetData;
  setBudgetData: (data: BudgetData) => void;
  addPosition: (position: BudgetPosition) => void;
  clearData: () => void;
}

const BudgetContext = createContext<BudgetContextType | undefined>(undefined);

export const BudgetProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [budgetData, setBudgetDataState] = useState<BudgetData>({
    positions: [],
    lastUpdated: undefined,
  });

  const setBudgetData = (data: BudgetData) => {
    setBudgetDataState({
      ...data,
      lastUpdated: new Date(),
    });
  };

  const addPosition = (position: BudgetPosition) => {
    setBudgetDataState(prev => ({
      positions: [...prev.positions, position],
      lastUpdated: new Date(),
    }));
  };

  const clearData = () => {
    setBudgetDataState({
      positions: [],
      lastUpdated: new Date(),
    });
  };

  return (
    <BudgetContext.Provider value={{ budgetData, setBudgetData, addPosition, clearData }}>
      {children}
    </BudgetContext.Provider>
  );
};

export const useBudget = () => {
  const context = useContext(BudgetContext);
  if (context === undefined) {
    throw new Error('useBudget must be used within a BudgetProvider');
  }
  return context;
};
