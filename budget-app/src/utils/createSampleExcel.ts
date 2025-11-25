import * as XLSX from 'xlsx';
import { demoPositions } from '../data/demoData';

export const createSampleExcelFile = () => {
  const data = demoPositions.map(p => ({
    ID: p.id,
    Kostenstelle: p.kostenstelle,
    Beschreibung: p.description || '',
    Kategorie: p.category || '',
    Betrag: p.betrag,
    Faktor: p.faktor,
    Pauschale: p.pauschale,
    Jahresbetrag: p.jahresbetrag,
    Jahr: p.year,
  }));

  const worksheet = XLSX.utils.json_to_sheet(data);
  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, 'Budget');

  // Generate buffer
  XLSX.writeFile(workbook, 'budget_sample.xlsx');
};

// This function can be called from the browser console to download a sample file
if (typeof window !== 'undefined') {
  (window as any).downloadSampleBudget = createSampleExcelFile;
}
