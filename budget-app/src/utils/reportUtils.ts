import type { BudgetPosition, KostenstelleSummary, CategorySummary } from '../types/budget';

export const calculateKostenstelleSummary = (positions: BudgetPosition[]): KostenstelleSummary[] => {
  const summaryMap = new Map<string, KostenstelleSummary>();

  positions.forEach(pos => {
    const existing = summaryMap.get(pos.kostenstelle);
    if (existing) {
      existing.totalBetrag += pos.betrag;
      existing.totalJahresbetrag += pos.jahresbetrag;
      existing.count += 1;
      existing.avgFaktor = (existing.avgFaktor * (existing.count - 1) + pos.faktor) / existing.count;
    } else {
      summaryMap.set(pos.kostenstelle, {
        kostenstelle: pos.kostenstelle,
        totalBetrag: pos.betrag,
        totalJahresbetrag: pos.jahresbetrag,
        count: 1,
        avgFaktor: pos.faktor,
      });
    }
  });

  return Array.from(summaryMap.values()).sort((a, b) => b.totalJahresbetrag - a.totalJahresbetrag);
};

export const calculateCategorySummary = (positions: BudgetPosition[]): CategorySummary[] => {
  const summaryMap = new Map<string, { totalAmount: number; count: number }>();
  let totalOverall = 0;

  positions.forEach(pos => {
    const category = pos.category || 'Sonstige';
    const existing = summaryMap.get(category);
    totalOverall += pos.jahresbetrag;

    if (existing) {
      existing.totalAmount += pos.jahresbetrag;
      existing.count += 1;
    } else {
      summaryMap.set(category, {
        totalAmount: pos.jahresbetrag,
        count: 1,
      });
    }
  });

  return Array.from(summaryMap.entries())
    .map(([category, data]) => ({
      category,
      totalAmount: data.totalAmount,
      count: data.count,
      percentage: totalOverall > 0 ? (data.totalAmount / totalOverall) * 100 : 0,
    }))
    .sort((a, b) => b.totalAmount - a.totalAmount);
};

export const calculateMonthlyBreakdown = (positions: BudgetPosition[]) => {
  const monthlyTotal = positions.reduce((sum, pos) => sum + pos.jahresbetrag, 0);
  const monthlyAverage = monthlyTotal / 12;

  return Array.from({ length: 12 }, (_, i) => ({
    month: new Date(2025, i, 1).toLocaleDateString('de-DE', { month: 'short' }),
    amount: Math.round(monthlyAverage * 100) / 100,
  }));
};

export const calculateTopCostCenters = (positions: BudgetPosition[], limit = 5): KostenstelleSummary[] => {
  return calculateKostenstelleSummary(positions).slice(0, limit);
};

export const formatCurrency = (value: number): string => {
  return new Intl.NumberFormat('de-DE', {
    style: 'currency',
    currency: 'EUR',
  }).format(value);
};

export const formatPercentage = (value: number): string => {
  return `${value.toFixed(1)}%`;
};
