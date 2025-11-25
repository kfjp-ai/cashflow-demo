import * as XLSX from 'xlsx';
import type { BudgetPosition } from '../types/budget';

export const parseExcelFile = (file: File): Promise<BudgetPosition[]> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();

    reader.onload = (e) => {
      try {
        const data = e.target?.result;
        const workbook = XLSX.read(data, { type: 'binary' });
        const sheetName = workbook.SheetNames[0];
        const worksheet = workbook.Sheets[sheetName];
        const jsonData = XLSX.utils.sheet_to_json<any>(worksheet);

        const positions: BudgetPosition[] = jsonData.map((row, index) => ({
          id: row.ID || row.id || `BP-${String(index + 1).padStart(4, '0')}`,
          kostenstelle: row.Kostenstelle || row.kostenstelle || '',
          betrag: parseFloat(row.Betrag || row.betrag || 0),
          faktor: parseFloat(row.Faktor || row.faktor || 1),
          pauschale: parseFloat(row.Pauschale || row.pauschale || 0),
          jahresbetrag: parseFloat(row.Jahresbetrag || row.jahresbetrag || 0),
          year: parseInt(row.Jahr || row.year || new Date().getFullYear()),
          description: row.Beschreibung || row.description || row.Description || '',
          category: row.Kategorie || row.category || row.Category || '',
        }));

        resolve(positions);
      } catch (error) {
        reject(new Error('Fehler beim Lesen der Excel-Datei: ' + error));
      }
    };

    reader.onerror = () => {
      reject(new Error('Fehler beim Laden der Datei'));
    };

    reader.readAsBinaryString(file);
  });
};

export const exportToExcel = (positions: BudgetPosition[], filename = 'budget_export.xlsx') => {
  const worksheet = XLSX.utils.json_to_sheet(
    positions.map(p => ({
      ID: p.id,
      Kostenstelle: p.kostenstelle,
      Beschreibung: p.description || '',
      Kategorie: p.category || '',
      Betrag: p.betrag,
      Faktor: p.faktor,
      Pauschale: p.pauschale,
      Jahresbetrag: p.jahresbetrag,
      Jahr: p.year,
    }))
  );

  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, 'Budget');
  XLSX.writeFile(workbook, filename);
};
