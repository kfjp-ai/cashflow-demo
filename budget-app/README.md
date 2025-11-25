# Budget Manager POC

Eine offline-fähige Web-Anwendung zur Verwaltung von Budget-Daten mit Excel-Import/Export-Funktionalität.

## Features

- **Excel-Import**: Laden Sie Budget-Daten aus Excel-Dateien (.xlsx, .xls)
- **Offline-Funktionalität**: Alle Daten werden im Browser-Speicher gehalten (keine Server-Kommunikation)
- **Drei Hauptseiten**:
  - **Input Data**: Excel-Upload, Daten-Anzeige und Export
  - **Overview**: Übersicht mit Schlüsselmetriken und Top-Listen
  - **Reports**: Detaillierte Berichte mit Visualisierungen

## Technologie-Stack

- React 18 + TypeScript
- Vite (Build-Tool)
- Tailwind CSS (Styling)
- SheetJS/xlsx (Excel-Verarbeitung)
- React Router (Navigation)
- Recharts (Diagramme und Visualisierungen)

## Installation

```bash
npm install
```

## Entwicklung

```bash
npm run dev
```

Die Anwendung läuft dann unter `http://localhost:5173`

## Build für Produktion

```bash
npm run build
```

Die Build-Dateien werden im `dist/` Ordner erstellt.

## Verwendung

### 1. Demo-Daten laden

Klicken Sie auf "Demo-Daten laden", um die Anwendung mit Beispieldaten zu füllen.

### 2. Excel-Datei hochladen

1. Klicken Sie auf "Beispiel-Excel herunterladen", um eine Vorlage zu erhalten
2. Klicken Sie auf "Excel hochladen" und wählen Sie Ihre Datei aus

### Excel-Datei-Format

Die Excel-Datei sollte folgende Spalten enthalten:

| Spalte | Beschreibung |
|--------|--------------|
| ID | Eindeutige Position-ID |
| Kostenstelle | Kostenstellen-ID (z.B. IT-001, HR-001) |
| Beschreibung | Beschreibung der Position |
| Kategorie | Kategorie (z.B. IT, Personal, Marketing) |
| Betrag | Grundbetrag in EUR |
| Faktor | Multiplikator-Faktor |
| Pauschale | Pauschalbetrag in EUR |
| Jahresbetrag | Berechneter Jahresbetrag |
| Jahr | Budget-Jahr |

### 3. Berichte anzeigen

Navigieren Sie zu "Overview" oder "Reports", um:
- Gesamtbudget-Übersicht zu sehen
- Top Kostenstellen zu analysieren
- Kategorien-Verteilung zu betrachten
- Monatliche Aufschlüsselungen zu prüfen

## Datenstruktur

```typescript
interface BudgetPosition {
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
```

## Berechnungslogik

```
jahresbetrag = (betrag * faktor + pauschale) * 12
```

## Features für zukünftige Entwicklung

- [ ] Benutzer-Authentifizierung
- [ ] Daten-Persistierung (LocalStorage/IndexedDB)
- [ ] Erweiterte Filtermöglichkeiten
- [ ] Vergleich zwischen Jahren
- [ ] Budget vs. Ist-Vergleich
- [ ] PDF-Export für Berichte
- [ ] Mehrsprachigkeit (Englisch/Deutsch)
- [ ] Dunkler Modus

## Lizenz

MIT
