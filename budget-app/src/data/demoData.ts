import type { BudgetPosition } from '../types/budget';

export const generateDemoData = (): BudgetPosition[] => {
  const currentYear = new Date().getFullYear();

  const kostenstellen = [
    { id: 'IT-001', name: 'IT-Infrastruktur', category: 'IT' },
    { id: 'IT-002', name: 'Software-Lizenzen', category: 'IT' },
    { id: 'HR-001', name: 'Personalverwaltung', category: 'Personal' },
    { id: 'HR-002', name: 'Weiterbildung', category: 'Personal' },
    { id: 'MKT-001', name: 'Online-Marketing', category: 'Marketing' },
    { id: 'MKT-002', name: 'Eventmanagement', category: 'Marketing' },
    { id: 'VTR-001', name: 'Vertriebsaußendienst', category: 'Vertrieb' },
    { id: 'VTR-002', name: 'Kundenakquise', category: 'Vertrieb' },
    { id: 'FIN-001', name: 'Buchhaltung', category: 'Finanzen' },
    { id: 'FIN-002', name: 'Controlling', category: 'Finanzen' },
    { id: 'ADM-001', name: 'Büromiete', category: 'Administration' },
    { id: 'ADM-002', name: 'Büromaterial', category: 'Administration' },
    { id: 'LOG-001', name: 'Fuhrpark', category: 'Logistik' },
    { id: 'LOG-002', name: 'Lagerhaltung', category: 'Logistik' },
    { id: 'F&E-001', name: 'Forschung', category: 'Entwicklung' },
    { id: 'F&E-002', name: 'Produktentwicklung', category: 'Entwicklung' },
  ];

  const positions: BudgetPosition[] = [];
  let counter = 1;

  kostenstellen.forEach((kst) => {
    // Generate 2-4 positions per Kostenstelle
    const numPositions = Math.floor(Math.random() * 3) + 2;

    for (let i = 0; i < numPositions; i++) {
      const betrag = Math.round((Math.random() * 15000 + 5000) * 100) / 100; // 5000-20000 EUR
      const faktor = Math.round((Math.random() * 0.5 + 0.5) * 100) / 100; // 0.5-1.0
      const pauschale = Math.round((Math.random() * 2000 + 500) * 100) / 100; // 500-2500 EUR
      const jahresbetrag = Math.round((betrag * faktor + pauschale) * 12 * 100) / 100;

      positions.push({
        id: `BP-${String(counter).padStart(4, '0')}`,
        kostenstelle: kst.id,
        betrag,
        faktor,
        pauschale,
        jahresbetrag,
        year: currentYear,
        description: kst.name,
        category: kst.category,
      });

      counter++;
    }
  });

  return positions;
};

export const demoPositions = generateDemoData();
