export interface BudgetPosition {
  id: string;
  kostenstelle: string;
  betrag: number;
  faktor: number;
  pauschale: number;
  jahresbetrag: number;
  year: number;
  description?: string;
  category?: string;
}

export interface BudgetData {
  positions: BudgetPosition[];
  lastUpdated?: Date;
}

export interface KostenstelleSummary {
  kostenstelle: string;
  totalBetrag: number;
  totalJahresbetrag: number;
  count: number;
  avgFaktor: number;
}

export interface CategorySummary {
  category: string;
  totalAmount: number;
  count: number;
  percentage: number;
}

export interface MonthlyData {
  month: string;
  amount: number;
}
