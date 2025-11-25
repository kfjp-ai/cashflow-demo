import React, { useMemo } from 'react';
import { useBudget } from '../context/BudgetContext';
import { formatCurrency } from '../utils/reportUtils';
import { calculateKostenstelleSummary, calculateCategorySummary } from '../utils/reportUtils';

const Overview: React.FC = () => {
  const { budgetData } = useBudget();

  const metrics = useMemo(() => {
    const positions = budgetData.positions;

    const totalJahresbetrag = positions.reduce((sum, pos) => sum + pos.jahresbetrag, 0);
    const totalBetrag = positions.reduce((sum, pos) => sum + pos.betrag, 0);
    const totalPauschale = positions.reduce((sum, pos) => sum + pos.pauschale, 0);
    const avgFaktor = positions.length > 0
      ? positions.reduce((sum, pos) => sum + pos.faktor, 0) / positions.length
      : 0;

    const kostenstellenCount = new Set(positions.map(p => p.kostenstelle)).size;
    const categoriesCount = new Set(positions.map(p => p.category)).size;

    return {
      totalJahresbetrag,
      totalBetrag,
      totalPauschale,
      avgFaktor,
      positionsCount: positions.length,
      kostenstellenCount,
      categoriesCount,
      monthlyAverage: totalJahresbetrag / 12,
    };
  }, [budgetData.positions]);

  const topKostenstellen = useMemo(() => {
    return calculateKostenstelleSummary(budgetData.positions).slice(0, 5);
  }, [budgetData.positions]);

  const topCategories = useMemo(() => {
    return calculateCategorySummary(budgetData.positions).slice(0, 5);
  }, [budgetData.positions]);

  if (budgetData.positions.length === 0) {
    return (
      <div className="p-6">
        <h1 className="text-3xl font-bold mb-6 text-gray-800">Overview</h1>
        <div className="text-center py-12 bg-gray-50 rounded-lg border-2 border-dashed border-gray-300">
          <p className="text-gray-600">
            Keine Daten verfügbar. Bitte laden Sie Daten auf der "Input Data" Seite.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6 text-gray-800">Overview</h1>

      {/* Key Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <MetricCard
          title="Gesamt-Jahresbudget"
          value={formatCurrency(metrics.totalJahresbetrag)}
          subtitle="Alle Positionen"
          color="bg-blue-500"
        />
        <MetricCard
          title="Durchschnitt/Monat"
          value={formatCurrency(metrics.monthlyAverage)}
          subtitle="Monatlicher Durchschnitt"
          color="bg-green-500"
        />
        <MetricCard
          title="Budget-Positionen"
          value={metrics.positionsCount.toString()}
          subtitle={`${metrics.kostenstellenCount} Kostenstellen`}
          color="bg-purple-500"
        />
        <MetricCard
          title="Durchschnittlicher Faktor"
          value={metrics.avgFaktor.toFixed(2)}
          subtitle={`${metrics.categoriesCount} Kategorien`}
          color="bg-orange-500"
        />
      </div>

      {/* Secondary Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-sm font-medium text-gray-500 mb-2">Gesamt-Betrag</h3>
          <p className="text-2xl font-bold text-gray-900">{formatCurrency(metrics.totalBetrag)}</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-sm font-medium text-gray-500 mb-2">Gesamt-Pauschale</h3>
          <p className="text-2xl font-bold text-gray-900">{formatCurrency(metrics.totalPauschale)}</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-sm font-medium text-gray-500 mb-2">Kostenstellen</h3>
          <p className="text-2xl font-bold text-gray-900">{metrics.kostenstellenCount}</p>
        </div>
      </div>

      {/* Top Lists */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Top Kostenstellen */}
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-xl font-bold mb-4 text-gray-800">Top 5 Kostenstellen</h2>
          <div className="space-y-3">
            {topKostenstellen.map((kst, index) => (
              <div key={kst.kostenstelle} className="flex items-center justify-between p-3 bg-gray-50 rounded">
                <div className="flex items-center">
                  <span className="w-8 h-8 bg-blue-500 text-white rounded-full flex items-center justify-center font-bold text-sm mr-3">
                    {index + 1}
                  </span>
                  <div>
                    <p className="font-semibold text-gray-900">{kst.kostenstelle}</p>
                    <p className="text-xs text-gray-500">{kst.count} Positionen</p>
                  </div>
                </div>
                <p className="font-bold text-gray-900">{formatCurrency(kst.totalJahresbetrag)}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Top Categories */}
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-xl font-bold mb-4 text-gray-800">Top 5 Kategorien</h2>
          <div className="space-y-3">
            {topCategories.map((cat, index) => (
              <div key={cat.category} className="flex items-center justify-between p-3 bg-gray-50 rounded">
                <div className="flex items-center flex-1">
                  <span className="w-8 h-8 bg-green-500 text-white rounded-full flex items-center justify-center font-bold text-sm mr-3">
                    {index + 1}
                  </span>
                  <div className="flex-1">
                    <p className="font-semibold text-gray-900">{cat.category}</p>
                    <p className="text-xs text-gray-500">{cat.count} Positionen · {cat.percentage.toFixed(1)}%</p>
                  </div>
                </div>
                <p className="font-bold text-gray-900">{formatCurrency(cat.totalAmount)}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

interface MetricCardProps {
  title: string;
  value: string;
  subtitle: string;
  color: string;
}

const MetricCard: React.FC<MetricCardProps> = ({ title, value, subtitle, color }) => {
  return (
    <div className="bg-white rounded-lg shadow overflow-hidden">
      <div className={`${color} h-2`}></div>
      <div className="p-6">
        <h3 className="text-sm font-medium text-gray-500 mb-2">{title}</h3>
        <p className="text-3xl font-bold text-gray-900 mb-1">{value}</p>
        <p className="text-xs text-gray-600">{subtitle}</p>
      </div>
    </div>
  );
};

export default Overview;
