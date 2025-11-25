import React, { useRef } from 'react';
import { useBudget } from '../context/BudgetContext';
import { parseExcelFile, exportToExcel } from '../utils/excelUtils';
import { demoPositions } from '../data/demoData';
import { formatCurrency } from '../utils/reportUtils';

const InputData: React.FC = () => {
  const { budgetData, setBudgetData } = useBudget();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    try {
      const positions = await parseExcelFile(file);
      setBudgetData({ positions });
      alert(`${positions.length} Budget-Positionen erfolgreich geladen!`);
    } catch (error) {
      alert('Fehler beim Laden der Datei: ' + error);
    }
  };

  const handleLoadDemo = () => {
    setBudgetData({ positions: demoPositions });
    alert(`${demoPositions.length} Demo-Positionen geladen!`);
  };

  const handleDownloadSample = () => {
    exportToExcel(demoPositions, 'budget_sample.xlsx');
  };

  const handleExport = () => {
    if (budgetData.positions.length === 0) {
      alert('Keine Daten zum Exportieren vorhanden!');
      return;
    }
    exportToExcel(budgetData.positions);
  };

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6 text-gray-800">Input Data</h1>

      {/* Action Buttons */}
      <div className="mb-6 flex gap-4 flex-wrap">
        <button
          onClick={() => fileInputRef.current?.click()}
          className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-medium transition-colors"
        >
          Excel hochladen
        </button>
        <input
          ref={fileInputRef}
          type="file"
          accept=".xlsx,.xls"
          onChange={handleFileUpload}
          className="hidden"
        />
        <button
          onClick={handleLoadDemo}
          className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-lg font-medium transition-colors"
        >
          Demo-Daten laden
        </button>
        <button
          onClick={handleDownloadSample}
          className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-2 rounded-lg font-medium transition-colors"
        >
          Beispiel-Excel herunterladen
        </button>
        <button
          onClick={handleExport}
          disabled={budgetData.positions.length === 0}
          className="bg-gray-600 hover:bg-gray-700 text-white px-6 py-2 rounded-lg font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Als Excel exportieren
        </button>
      </div>

      {/* Data Info */}
      <div className="mb-4 p-4 bg-blue-50 rounded-lg border border-blue-200">
        <p className="text-sm text-gray-700">
          <span className="font-semibold">{budgetData.positions.length}</span> Positionen geladen
          {budgetData.lastUpdated && (
            <span className="ml-4 text-gray-600">
              Zuletzt aktualisiert: {budgetData.lastUpdated.toLocaleString('de-DE')}
            </span>
          )}
        </p>
      </div>

      {/* Data Table */}
      {budgetData.positions.length > 0 ? (
        <div className="overflow-x-auto bg-white rounded-lg shadow">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  ID
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Kostenstelle
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Beschreibung
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Betrag
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Faktor
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Pauschale
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Jahresbetrag
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Kategorie
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {budgetData.positions.map((position) => (
                <tr key={position.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {position.id}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    {position.kostenstelle}
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-600">
                    {position.description}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-right text-gray-900">
                    {formatCurrency(position.betrag)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-right text-gray-900">
                    {position.faktor.toFixed(2)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-right text-gray-900">
                    {formatCurrency(position.pauschale)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-right font-semibold text-gray-900">
                    {formatCurrency(position.jahresbetrag)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                    {position.category}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="text-center py-12 bg-gray-50 rounded-lg border-2 border-dashed border-gray-300">
          <p className="text-gray-600">
            Keine Daten vorhanden. Laden Sie eine Excel-Datei hoch oder nutzen Sie die Demo-Daten.
          </p>
        </div>
      )}
    </div>
  );
};

export default InputData;
