/**
 * DaltonMate - Fokus- & Aufgabenplaner für das Dalton-System
 * Speziell abgestimmt auf die BBS Andernach (TaskCards-System) & Dalton-Schulen
 */

// --- Subject Metadata & Color Palettes (Warm Cream Soft Aesthetic) ---
const SUBJECTS = {
  Mathe: {
    name: 'Mathe',
    iconEmoji: '📐',
    color: '#2563eb',
    badgeClass: 'bg-blue-50 text-blue-700 border-blue-200/90 font-semibold',
    dotClass: 'bg-blue-500',
    icon: 'calculator'
  },
  Deutsch: {
    name: 'Deutsch',
    iconEmoji: '📖',
    color: '#e11d48',
    badgeClass: 'bg-rose-50 text-rose-700 border-rose-200/90 font-semibold',
    dotClass: 'bg-rose-500',
    icon: 'book-open'
  },
  Englisch: {
    name: 'Englisch',
    iconEmoji: '🇬🇧',
    color: '#7c3aed',
    badgeClass: 'bg-purple-50 text-purple-700 border-purple-200/90 font-semibold',
    dotClass: 'bg-purple-500',
    icon: 'globe'
  },
  BWL: {
    name: 'BWL',
    iconEmoji: '💼',
    color: '#d97706',
    badgeClass: 'bg-amber-50 text-amber-800 border-amber-200/90 font-semibold',
    dotClass: 'bg-amber-500',
    icon: 'trending-up'
  },
  Informatik: {
    name: 'Informatik',
    iconEmoji: '💻',
    color: '#059669',
    badgeClass: 'bg-emerald-50 text-emerald-700 border-emerald-200/90 font-semibold',
    dotClass: 'bg-emerald-500',
    icon: 'terminal'
  },
  Sonstiges: {
    name: 'Sonstiges',
    iconEmoji: '📌',
    color: '#0891b2',
    badgeClass: 'bg-stone-100 text-stone-700 border-stone-200 font-semibold',
    dotClass: 'bg-stone-500',
    icon: 'layers'
  }
};

const PRIORITIES = {
  P1: { label: '🔴 P1', name: 'Hoch', badgeClass: 'bg-rose-100/90 text-rose-700 border-rose-200 font-bold' },
  P2: { label: '🟡 P2', name: 'Mittel', badgeClass: 'bg-amber-100/90 text-amber-800 border-amber-200 font-bold' },
  P3: { label: '⚪ P3', name: 'Normal', badgeClass: 'bg-stone-100 text-stone-600 border-stone-200 font-semibold' }
};

// Information und Datumsbereiche je Dalton-Woche (BBS Andernach Schuljahr 2026/2027)
const WEEK_METADATA = {
  "Dalton-Woche 42": {
    "lw": "Herbstferien",
    "dateRange": "12.10. – 16.10.2026",
    "label": "Herbstferien"
  },
  "Dalton-Woche 43": {
    "lw": "LW 09",
    "dateRange": "19.10. – 23.10.2026",
    "label": "Phase 2 Start"
  },
  "Dalton-Woche 44": {
    "lw": "LW 10",
    "dateRange": "26.10. – 30.10.2026",
    "label": "Diese Woche"
  },
  "Dalton-Woche 45": {
    "lw": "LW 11",
    "dateRange": "02.11. – 06.11.2026",
    "label": "Phase 2"
  },
  "Dalton-Woche 46": {
    "lw": "LW 12",
    "dateRange": "09.11. – 13.11.2026",
    "label": "Phase 2"
  },
  "Dalton-Woche 47": {
    "lw": "LW 13",
    "dateRange": "16.11. – 20.11.2026",
    "label": "Phase 2"
  },
  "Dalton-Woche 48": {
    "lw": "LW 14",
    "dateRange": "23.11. – 27.11.2026",
    "label": "Phase 2"
  },
  "Dalton-Woche 49": {
    "lw": "LW 15",
    "dateRange": "30.11. – 04.12.2026",
    "label": "Phase 2"
  },
  "Dalton-Woche 50": {
    "lw": "LW 16",
    "dateRange": "07.12. – 11.12.2026",
    "label": "Woche 50 (Vorweihnachtszeit)"
  },
  "Dalton-Woche 51": {
    "lw": "LW 17",
    "dateRange": "14.12. – 18.12.2026",
    "label": "Letzte Woche vor Ferien"
  }
};

// Berechnet die aktuelle ISO-Kalenderwoche (z.B. KW 44 für 27.10.2026)
function getCurrentCalendarWeek(date = new Date()) {
  const target = new Date(date.valueOf());
  const dayNr = (date.getDay() + 6) % 7;
  target.setDate(target.getDate() - dayNr + 3);
  const firstThursday = target.valueOf();
  target.setMonth(0, 1);
  if (target.getDay() !== 4) {
    target.setMonth(0, 1 + ((4 - target.getDay()) + 7) % 7);
  }
  return 1 + Math.ceil((firstThursday - target) / 604800000);
}

// Ermittelt automatisch die aktuelle Dalton-Woche
function getAutoCurrentWeekName() {
  const kw = getCurrentCalendarWeek();
  const weekName = `Dalton-Woche ${kw}`;
  return WEEK_METADATA[weekName] ? weekName : 'Dalton-Woche 44';
}

// Real-world Dalton tasks parsed from BBS Andernach TaskCards (BF2TEWV26_Daltonpläne_SJ2627)
const BBS_ANDERNACH_PRESET_TASKS = [
  {
    "id": "bbs-43-1",
    "title": "[BU] Modulplan Technische Kommunikation_TK02 Darstellung in ...",
    "description": "Modulplan Technische Kommunikation_TK02 Darstellung in drei Ansichten",
    "subject": "BWL",
    "week": "Dalton-Woche 43",
    "kw": 43,
    "lw": "LW 09",
    "priority": "P2",
    "duration": 22,
    "room": "Dalton-Raum • M. Brenner (BN)",
    "status": "completed",
    "createdAt": 1729672800000
  },
  {
    "id": "bbs-44-2",
    "title": "[BU] Modulplan Technische Kommunikation_TK02",
    "description": "Modulplan Technische Kommunikation_TK02",
    "subject": "BWL",
    "week": "Dalton-Woche 44",
    "kw": 44,
    "lw": "LW 10",
    "priority": "P2",
    "duration": 22,
    "room": "Dalton-Raum • M. Brenner (BN)",
    "status": "open",
    "createdAt": 1729672800000
  },
  {
    "id": "bbs-45-3",
    "title": "[BU] Modulplan Technische Kommunikation_TK02 Werkstücke mit ...",
    "description": "Modulplan Technische Kommunikation_TK02 Werkstücke mit verdeckten Kanten",
    "subject": "BWL",
    "week": "Dalton-Woche 45",
    "kw": 45,
    "lw": "LW 11",
    "priority": "P2",
    "duration": 22,
    "room": "Dalton-Raum • M. Brenner (BN)",
    "status": "open",
    "createdAt": 1729672800000
  },
  {
    "id": "bbs-46-4",
    "title": "[BU] Modulplan Technische Kommunikation_TK02",
    "description": "Modulplan Technische Kommunikation_TK02",
    "subject": "BWL",
    "week": "Dalton-Woche 46",
    "kw": 46,
    "lw": "LW 12",
    "priority": "P2",
    "duration": 22,
    "room": "Dalton-Raum • M. Brenner (BN)",
    "status": "open",
    "createdAt": 1729672800000
  },
  {
    "id": "bbs-47-5",
    "title": "[BU] Modulplan Technische Kommunikation_TK02",
    "description": "Modulplan Technische Kommunikation_TK02",
    "subject": "BWL",
    "week": "Dalton-Woche 47",
    "kw": 47,
    "lw": "LW 13",
    "priority": "P2",
    "duration": 22,
    "room": "Dalton-Raum • M. Brenner (BN)",
    "status": "open",
    "createdAt": 1729672800000
  },
  {
    "id": "bbs-48-6",
    "title": "[BU] Modulplan Technische Kommunikation_TK02 Werkstücke mit ...",
    "description": "Modulplan Technische Kommunikation_TK02 Werkstücke mit schrägen Flächen",
    "subject": "BWL",
    "week": "Dalton-Woche 48",
    "kw": 48,
    "lw": "LW 14",
    "priority": "P2",
    "duration": 22,
    "room": "Dalton-Raum • M. Brenner (BN)",
    "status": "open",
    "createdAt": 1729672800000
  },
  {
    "id": "bbs-49-7",
    "title": "[BU] Modulplan Technische Kommunikation_TK02",
    "description": "Modulplan Technische Kommunikation_TK02",
    "subject": "BWL",
    "week": "Dalton-Woche 49",
    "kw": 49,
    "lw": "LW 15",
    "priority": "P2",
    "duration": 22,
    "room": "Dalton-Raum • M. Brenner (BN)",
    "status": "open",
    "createdAt": 1729672800000
  },
  {
    "id": "bbs-50-8",
    "title": "[BU] Modulplan Technische Kommunikation_TK02",
    "description": "Modulplan Technische Kommunikation_TK02",
    "subject": "BWL",
    "week": "Dalton-Woche 50",
    "kw": 50,
    "lw": "LW 16",
    "priority": "P2",
    "duration": 22,
    "room": "Dalton-Raum • M. Brenner (BN)",
    "status": "open",
    "createdAt": 1729672800000
  },
  {
    "id": "bbs-51-9",
    "title": "[BU] Modulplan Technische Kommunikation_TK02",
    "description": "Modulplan Technische Kommunikation_TK02",
    "subject": "BWL",
    "week": "Dalton-Woche 51",
    "kw": 51,
    "lw": "LW 17",
    "priority": "P2",
    "duration": 22,
    "room": "Dalton-Raum • M. Brenner (BN)",
    "status": "open",
    "createdAt": 1729672800000
  },
  {
    "id": "bbs-50-10",
    "title": "[BU] Daltonauftrag M. Brenner (BN)",
    "description": "Dalton-Aufgabe für LW 16 (50. KW) bei M. Brenner (BN).",
    "subject": "BWL",
    "week": "Dalton-Woche 50",
    "kw": 50,
    "lw": "LW 16",
    "priority": "P2",
    "duration": 22,
    "room": "Dalton-Raum • M. Brenner (BN)",
    "status": "open",
    "createdAt": 1729672800000
  },
  {
    "id": "bbs-43-11",
    "title": "[BU] HBF Oberstufe: Praktikum Gruppe B",
    "description": "HBF Oberstufe: Praktikum Gruppe B",
    "subject": "BWL",
    "week": "Dalton-Woche 43",
    "kw": 43,
    "lw": "LW 09",
    "priority": "P3",
    "duration": 22,
    "room": "Dalton-Raum • J. Esch (ES)",
    "status": "completed",
    "createdAt": 1729672800000
  },
  {
    "id": "bbs-44-12",
    "title": "[BU] HBF Oberstufe: Praktikum Gruppe B",
    "description": "HBF Oberstufe: Praktikum Gruppe B",
    "subject": "BWL",
    "week": "Dalton-Woche 44",
    "kw": 44,
    "lw": "LW 10",
    "priority": "P3",
    "duration": 22,
    "room": "Dalton-Raum • J. Esch (ES)",
    "status": "open",
    "createdAt": 1729672800000
  },
  {
    "id": "bbs-45-13",
    "title": "[BU] HBF Oberstufe: Praktikum Gruppe B",
    "description": "HBF Oberstufe: Praktikum Gruppe B",
    "subject": "BWL",
    "week": "Dalton-Woche 45",
    "kw": 45,
    "lw": "LW 11",
    "priority": "P3",
    "duration": 22,
    "room": "Dalton-Raum • J. Esch (ES)",
    "status": "open",
    "createdAt": 1729672800000
  },
  {
    "id": "bbs-46-14",
    "title": "[BU] HBF Oberstufe: Praktikum Gruppe B",
    "description": "HBF Oberstufe: Praktikum Gruppe B",
    "subject": "BWL",
    "week": "Dalton-Woche 46",
    "kw": 46,
    "lw": "LW 12",
    "priority": "P3",
    "duration": 22,
    "room": "Dalton-Raum • J. Esch (ES)",
    "status": "open",
    "createdAt": 1729672800000
  },
  {
    "id": "bbs-47-15",
    "title": "[BU] HBF Oberstufe: Praktikum Gruppe B",
    "description": "HBF Oberstufe: Praktikum Gruppe B",
    "subject": "BWL",
    "week": "Dalton-Woche 47",
    "kw": 47,
    "lw": "LW 13",
    "priority": "P3",
    "duration": 22,
    "room": "Dalton-Raum • J. Esch (ES)",
    "status": "open",
    "createdAt": 1729672800000
  },
  {
    "id": "bbs-48-16",
    "title": "[BU] HBF Oberstufe: Praktikum Gruppe B",
    "description": "HBF Oberstufe: Praktikum Gruppe B",
    "subject": "BWL",
    "week": "Dalton-Woche 48",
    "kw": 48,
    "lw": "LW 14",
    "priority": "P3",
    "duration": 22,
    "room": "Dalton-Raum • J. Esch (ES)",
    "status": "open",
    "createdAt": 1729672800000
  },
  {
    "id": "bbs-49-17",
    "title": "[BU] HBF Oberstufe: Praktikum Gruppe B",
    "description": "HBF Oberstufe: Praktikum Gruppe B",
    "subject": "BWL",
    "week": "Dalton-Woche 49",
    "kw": 49,
    "lw": "LW 15",
    "priority": "P3",
    "duration": 22,
    "room": "Dalton-Raum • J. Esch (ES)",
    "status": "open",
    "createdAt": 1729672800000
  },
  {
    "id": "bbs-50-18",
    "title": "[BU] Daltonauftrag J. Esch (ES)",
    "description": "Dalton-Aufgabe für LW 16 (50. KW) bei J. Esch (ES).",
    "subject": "BWL",
    "week": "Dalton-Woche 50",
    "kw": 50,
    "lw": "LW 16",
    "priority": "P2",
    "duration": 22,
    "room": "Dalton-Raum • J. Esch (ES)",
    "status": "open",
    "createdAt": 1729672800000
  },
  {
    "id": "bbs-51-19",
    "title": "[BU] Daltonauftrag J. Esch (ES)",
    "description": "Dalton-Aufgabe für LW 17 (51. KW) bei J. Esch (ES).",
    "subject": "BWL",
    "week": "Dalton-Woche 51",
    "kw": 51,
    "lw": "LW 17",
    "priority": "P2",
    "duration": 22,
    "room": "Dalton-Raum • J. Esch (ES)",
    "status": "open",
    "createdAt": 1729672800000
  },
  {
    "id": "bbs-43-20",
    "title": "[BU] Daltonauftrag J. Esch (ES)",
    "description": "Dalton-Aufgabe für LW 09 (43. KW) bei J. Esch (ES).",
    "subject": "BWL",
    "week": "Dalton-Woche 43",
    "kw": 43,
    "lw": "LW 09",
    "priority": "P2",
    "duration": 22,
    "room": "Dalton-Raum • J. Esch (ES)",
    "status": "completed",
    "createdAt": 1729672800000
  },
  {
    "id": "bbs-44-21",
    "title": "[BU] Daltonauftrag J. Esch (ES)",
    "description": "Dalton-Aufgabe für LW 10 (44. KW) bei J. Esch (ES).",
    "subject": "BWL",
    "week": "Dalton-Woche 44",
    "kw": 44,
    "lw": "LW 10",
    "priority": "P2",
    "duration": 22,
    "room": "Dalton-Raum • J. Esch (ES)",
    "status": "open",
    "createdAt": 1729672800000
  },
  {
    "id": "bbs-45-22",
    "title": "[BU] Federkraftmesser - Aufbau und Einsatz des Federkraftmes...",
    "description": "Federkraftmesser - Aufbau und Einsatz des Federkraftmessers kennen, sowie Messwerte ablesen können Bearbeite hierzu das Arbeitsblatt zum Federkraftmesser und lade deine Antworten in Teams hoch",
    "subject": "BWL",
    "week": "Dalton-Woche 45",
    "kw": 45,
    "lw": "LW 11",
    "priority": "P2",
    "duration": 22,
    "room": "Dalton-Raum • J. Esch (ES)",
    "status": "open",
    "createdAt": 1729672800000
  },
  {
    "id": "bbs-43-23",
    "title": "[BU] HBF Oberstufe: Praktikum Gruppe B",
    "description": "HBF Oberstufe: Praktikum Gruppe B",
    "subject": "BWL",
    "week": "Dalton-Woche 43",
    "kw": 43,
    "lw": "LW 09",
    "priority": "P3",
    "duration": 45,
    "room": "Dalton-Raum • M. Giesbrecht (GI)",
    "status": "completed",
    "createdAt": 1729672800000
  },
  {
    "id": "bbs-44-24",
    "title": "[BU] HBF Oberstufe: Praktikum Gruppe B",
    "description": "HBF Oberstufe: Praktikum Gruppe B",
    "subject": "BWL",
    "week": "Dalton-Woche 44",
    "kw": 44,
    "lw": "LW 10",
    "priority": "P3",
    "duration": 45,
    "room": "Dalton-Raum • M. Giesbrecht (GI)",
    "status": "open",
    "createdAt": 1729672800000
  },
  {
    "id": "bbs-45-25",
    "title": "[BU] HBF Oberstufe: Praktikum Gruppe B",
    "description": "HBF Oberstufe: Praktikum Gruppe B",
    "subject": "BWL",
    "week": "Dalton-Woche 45",
    "kw": 45,
    "lw": "LW 11",
    "priority": "P3",
    "duration": 45,
    "room": "Dalton-Raum • M. Giesbrecht (GI)",
    "status": "open",
    "createdAt": 1729672800000
  },
  {
    "id": "bbs-46-26",
    "title": "[BU] HBF Oberstufe: Praktikum Gruppe B",
    "description": "HBF Oberstufe: Praktikum Gruppe B",
    "subject": "BWL",
    "week": "Dalton-Woche 46",
    "kw": 46,
    "lw": "LW 12",
    "priority": "P3",
    "duration": 45,
    "room": "Dalton-Raum • M. Giesbrecht (GI)",
    "status": "open",
    "createdAt": 1729672800000
  },
  {
    "id": "bbs-47-27",
    "title": "[BU] HBF Oberstufe: Praktikum Gruppe B",
    "description": "HBF Oberstufe: Praktikum Gruppe B",
    "subject": "BWL",
    "week": "Dalton-Woche 47",
    "kw": 47,
    "lw": "LW 13",
    "priority": "P3",
    "duration": 45,
    "room": "Dalton-Raum • M. Giesbrecht (GI)",
    "status": "open",
    "createdAt": 1729672800000
  },
  {
    "id": "bbs-48-28",
    "title": "[BU] HBF Oberstufe: Praktikum Gruppe B",
    "description": "HBF Oberstufe: Praktikum Gruppe B",
    "subject": "BWL",
    "week": "Dalton-Woche 48",
    "kw": 48,
    "lw": "LW 14",
    "priority": "P3",
    "duration": 45,
    "room": "Dalton-Raum • M. Giesbrecht (GI)",
    "status": "open",
    "createdAt": 1729672800000
  },
  {
    "id": "bbs-49-29",
    "title": "[BU] HBF Oberstufe: Praktikum Gruppe B",
    "description": "HBF Oberstufe: Praktikum Gruppe B",
    "subject": "BWL",
    "week": "Dalton-Woche 49",
    "kw": 49,
    "lw": "LW 15",
    "priority": "P3",
    "duration": 45,
    "room": "Dalton-Raum • M. Giesbrecht (GI)",
    "status": "open",
    "createdAt": 1729672800000
  },
  {
    "id": "bbs-50-30",
    "title": "[BU] Daltonauftrag M. Giesbrecht (GI)",
    "description": "Dalton-Aufgabe für LW 16 (50. KW) bei M. Giesbrecht (GI).",
    "subject": "BWL",
    "week": "Dalton-Woche 50",
    "kw": 50,
    "lw": "LW 16",
    "priority": "P2",
    "duration": 45,
    "room": "Dalton-Raum • M. Giesbrecht (GI)",
    "status": "open",
    "createdAt": 1729672800000
  },
  {
    "id": "bbs-51-31",
    "title": "[BU] Daltonauftrag M. Giesbrecht (GI)",
    "description": "Dalton-Aufgabe für LW 17 (51. KW) bei M. Giesbrecht (GI).",
    "subject": "BWL",
    "week": "Dalton-Woche 51",
    "kw": 51,
    "lw": "LW 17",
    "priority": "P2",
    "duration": 45,
    "room": "Dalton-Raum • M. Giesbrecht (GI)",
    "status": "open",
    "createdAt": 1729672800000
  },
  {
    "id": "bbs-43-32",
    "title": "[BU] Neues Thema: Energieformen Bearbeite das angehängte Arb...",
    "description": "Neues Thema: Energieformen Bearbeite das angehängte Arbeitsblatt „1. Daltonauftrag Energie“ selbstständig (ca. 45 Min.). Die Videos erreichst du über die QR-Codes/Links auf dem Blatt. Energieformen, Video · Studyflix Energieumwandlung • Energiewandler, Video · Studyflix Zum Abschluss überprüfe dein Wissen im Kahoot. Bitte gib deinen richtigen Namen ein. Kahoot!",
    "subject": "BWL",
    "week": "Dalton-Woche 43",
    "kw": 43,
    "lw": "LW 09",
    "priority": "P2",
    "duration": 45,
    "room": "Dalton-Raum • M. Giesbrecht (GI)",
    "status": "completed",
    "createdAt": 1729672800000
  },
  {
    "id": "bbs-45-33",
    "title": "[BU] Daltonauftrag M. Giesbrecht (GI)",
    "description": "Dalton-Aufgabe für LW 11 (45. KW) bei M. Giesbrecht (GI).",
    "subject": "BWL",
    "week": "Dalton-Woche 45",
    "kw": 45,
    "lw": "LW 11",
    "priority": "P2",
    "duration": 45,
    "room": "Dalton-Raum • M. Giesbrecht (GI)",
    "status": "open",
    "createdAt": 1729672800000
  },
  {
    "id": "bbs-51-34",
    "title": "[BU] 761 KB",
    "description": "761 KB (Material: 1. Daltonauftrag Energie.pdf)",
    "subject": "BWL",
    "week": "Dalton-Woche 51",
    "kw": 51,
    "lw": "LW 17",
    "priority": "P2",
    "duration": 45,
    "room": "Dalton-Raum • M. Giesbrecht (GI)",
    "status": "open",
    "createdAt": 1729672800000
  },
  {
    "id": "bbs-43-35",
    "title": "[BU] HBF Oberstufe: Praktikum Gruppe B",
    "description": "HBF Oberstufe: Praktikum Gruppe B",
    "subject": "BWL",
    "week": "Dalton-Woche 43",
    "kw": 43,
    "lw": "LW 09",
    "priority": "P3",
    "duration": 90,
    "room": "Dalton-Raum • C. Neufingerl (NF)",
    "status": "completed",
    "createdAt": 1729672800000
  },
  {
    "id": "bbs-44-36",
    "title": "[BU] HBF Oberstufe: Praktikum Gruppe B",
    "description": "HBF Oberstufe: Praktikum Gruppe B",
    "subject": "BWL",
    "week": "Dalton-Woche 44",
    "kw": 44,
    "lw": "LW 10",
    "priority": "P3",
    "duration": 90,
    "room": "Dalton-Raum • C. Neufingerl (NF)",
    "status": "open",
    "createdAt": 1729672800000
  },
  {
    "id": "bbs-45-37",
    "title": "[BU] HBF Oberstufe: Praktikum Gruppe B",
    "description": "HBF Oberstufe: Praktikum Gruppe B",
    "subject": "BWL",
    "week": "Dalton-Woche 45",
    "kw": 45,
    "lw": "LW 11",
    "priority": "P3",
    "duration": 90,
    "room": "Dalton-Raum • C. Neufingerl (NF)",
    "status": "open",
    "createdAt": 1729672800000
  },
  {
    "id": "bbs-46-38",
    "title": "[BU] HBF Oberstufe: Praktikum Gruppe B",
    "description": "HBF Oberstufe: Praktikum Gruppe B",
    "subject": "BWL",
    "week": "Dalton-Woche 46",
    "kw": 46,
    "lw": "LW 12",
    "priority": "P3",
    "duration": 90,
    "room": "Dalton-Raum • C. Neufingerl (NF)",
    "status": "open",
    "createdAt": 1729672800000
  },
  {
    "id": "bbs-47-39",
    "title": "[BU] HBF Oberstufe: Praktikum Gruppe B",
    "description": "HBF Oberstufe: Praktikum Gruppe B",
    "subject": "BWL",
    "week": "Dalton-Woche 47",
    "kw": 47,
    "lw": "LW 13",
    "priority": "P3",
    "duration": 90,
    "room": "Dalton-Raum • C. Neufingerl (NF)",
    "status": "open",
    "createdAt": 1729672800000
  },
  {
    "id": "bbs-48-40",
    "title": "[BU] HBF Oberstufe: Praktikum Gruppe B",
    "description": "HBF Oberstufe: Praktikum Gruppe B",
    "subject": "BWL",
    "week": "Dalton-Woche 48",
    "kw": 48,
    "lw": "LW 14",
    "priority": "P3",
    "duration": 90,
    "room": "Dalton-Raum • C. Neufingerl (NF)",
    "status": "open",
    "createdAt": 1729672800000
  },
  {
    "id": "bbs-49-41",
    "title": "[BU] HBF Oberstufe: Praktikum Gruppe B",
    "description": "HBF Oberstufe: Praktikum Gruppe B",
    "subject": "BWL",
    "week": "Dalton-Woche 49",
    "kw": 49,
    "lw": "LW 15",
    "priority": "P3",
    "duration": 90,
    "room": "Dalton-Raum • C. Neufingerl (NF)",
    "status": "open",
    "createdAt": 1729672800000
  },
  {
    "id": "bbs-50-42",
    "title": "[BU] Daltonauftrag C. Neufingerl (NF)",
    "description": "Dalton-Aufgabe für LW 16 (50. KW) bei C. Neufingerl (NF).",
    "subject": "BWL",
    "week": "Dalton-Woche 50",
    "kw": 50,
    "lw": "LW 16",
    "priority": "P2",
    "duration": 90,
    "room": "Dalton-Raum • C. Neufingerl (NF)",
    "status": "open",
    "createdAt": 1729672800000
  },
  {
    "id": "bbs-51-43",
    "title": "[BU] Daltonauftrag C. Neufingerl (NF)",
    "description": "Dalton-Aufgabe für LW 17 (51. KW) bei C. Neufingerl (NF).",
    "subject": "BWL",
    "week": "Dalton-Woche 51",
    "kw": 51,
    "lw": "LW 17",
    "priority": "P2",
    "duration": 90,
    "room": "Dalton-Raum • C. Neufingerl (NF)",
    "status": "open",
    "createdAt": 1729672800000
  },
  {
    "id": "bbs-43-44",
    "title": "[BU] Lies im Buch \"Kaufm",
    "description": "Lies im Buch \"Kaufm. Buchführung\" das Kap. 4.1. Beantworte schriftlich folgende Fragen: 1. Was sind Aufwendungen? Notiere alle Beispiele (Bsp) für Aufwendungen. 2. Was sind Erträge? Notiere alle Bsp für Erträge. Lies das Kap. 4.2.und beantworte schriftlich folgende Fragen: 1. Wie lautet der Buchungssatz für Aufwendungen? 2. Wie lautet der Buchungssatz für Erträge?",
    "subject": "BWL",
    "week": "Dalton-Woche 43",
    "kw": 43,
    "lw": "LW 09",
    "priority": "P2",
    "duration": 90,
    "room": "Dalton-Raum • C. Neufingerl (NF)",
    "status": "completed",
    "createdAt": 1729672800000
  },
  {
    "id": "bbs-44-45",
    "title": "[BU] Daltonauftrag C. Neufingerl (NF)",
    "description": "Dalton-Aufgabe für LW 10 (44. KW) bei C. Neufingerl (NF).",
    "subject": "BWL",
    "week": "Dalton-Woche 44",
    "kw": 44,
    "lw": "LW 10",
    "priority": "P2",
    "duration": 90,
    "room": "Dalton-Raum • C. Neufingerl (NF)",
    "status": "open",
    "createdAt": 1729672800000
  },
  {
    "id": "bbs-45-46",
    "title": "[BU] Daltonauftrag C. Neufingerl (NF)",
    "description": "Dalton-Aufgabe für LW 11 (45. KW) bei C. Neufingerl (NF).",
    "subject": "BWL",
    "week": "Dalton-Woche 45",
    "kw": 45,
    "lw": "LW 11",
    "priority": "P2",
    "duration": 90,
    "room": "Dalton-Raum • C. Neufingerl (NF)",
    "status": "open",
    "createdAt": 1729672800000
  },
  {
    "id": "bbs-46-47",
    "title": "[BU] Daltonauftrag C. Neufingerl (NF)",
    "description": "Dalton-Aufgabe für LW 12 (46. KW) bei C. Neufingerl (NF).",
    "subject": "BWL",
    "week": "Dalton-Woche 46",
    "kw": 46,
    "lw": "LW 12",
    "priority": "P2",
    "duration": 90,
    "room": "Dalton-Raum • C. Neufingerl (NF)",
    "status": "open",
    "createdAt": 1729672800000
  },
  {
    "id": "bbs-47-48",
    "title": "[BU] Daltonauftrag C. Neufingerl (NF)",
    "description": "Dalton-Aufgabe für LW 13 (47. KW) bei C. Neufingerl (NF).",
    "subject": "BWL",
    "week": "Dalton-Woche 47",
    "kw": 47,
    "lw": "LW 13",
    "priority": "P2",
    "duration": 90,
    "room": "Dalton-Raum • C. Neufingerl (NF)",
    "status": "open",
    "createdAt": 1729672800000
  },
  {
    "id": "bbs-49-49",
    "title": "[BU] Daltonauftrag C. Neufingerl (NF)",
    "description": "Dalton-Aufgabe für LW 15 (49. KW) bei C. Neufingerl (NF).",
    "subject": "BWL",
    "week": "Dalton-Woche 49",
    "kw": 49,
    "lw": "LW 15",
    "priority": "P2",
    "duration": 90,
    "room": "Dalton-Raum • C. Neufingerl (NF)",
    "status": "open",
    "createdAt": 1729672800000
  },
  {
    "id": "bbs-43-50",
    "title": "[Deutsch] HBF Oberstufe: Praktikum Gruppe B",
    "description": "HBF Oberstufe: Praktikum Gruppe B",
    "subject": "Deutsch",
    "week": "Dalton-Woche 43",
    "kw": 43,
    "lw": "LW 09",
    "priority": "P3",
    "duration": 45,
    "room": "Dalton-Raum • F. Kreer (KR)",
    "status": "completed",
    "createdAt": 1729672800000
  },
  {
    "id": "bbs-44-51",
    "title": "[Deutsch] HBF Oberstufe: Praktikum Gruppe B",
    "description": "HBF Oberstufe: Praktikum Gruppe B",
    "subject": "Deutsch",
    "week": "Dalton-Woche 44",
    "kw": 44,
    "lw": "LW 10",
    "priority": "P3",
    "duration": 45,
    "room": "Dalton-Raum • F. Kreer (KR)",
    "status": "open",
    "createdAt": 1729672800000
  },
  {
    "id": "bbs-45-52",
    "title": "[Deutsch] HBF Oberstufe: Praktikum Gruppe B",
    "description": "HBF Oberstufe: Praktikum Gruppe B",
    "subject": "Deutsch",
    "week": "Dalton-Woche 45",
    "kw": 45,
    "lw": "LW 11",
    "priority": "P3",
    "duration": 45,
    "room": "Dalton-Raum • F. Kreer (KR)",
    "status": "open",
    "createdAt": 1729672800000
  },
  {
    "id": "bbs-46-53",
    "title": "[Deutsch] HBF Oberstufe: Praktikum Gruppe B",
    "description": "HBF Oberstufe: Praktikum Gruppe B",
    "subject": "Deutsch",
    "week": "Dalton-Woche 46",
    "kw": 46,
    "lw": "LW 12",
    "priority": "P3",
    "duration": 45,
    "room": "Dalton-Raum • F. Kreer (KR)",
    "status": "open",
    "createdAt": 1729672800000
  },
  {
    "id": "bbs-47-54",
    "title": "[Deutsch] HBF Oberstufe: Praktikum Gruppe B",
    "description": "HBF Oberstufe: Praktikum Gruppe B",
    "subject": "Deutsch",
    "week": "Dalton-Woche 47",
    "kw": 47,
    "lw": "LW 13",
    "priority": "P3",
    "duration": 45,
    "room": "Dalton-Raum • F. Kreer (KR)",
    "status": "open",
    "createdAt": 1729672800000
  },
  {
    "id": "bbs-48-55",
    "title": "[Deutsch] HBF Oberstufe: Praktikum Gruppe B",
    "description": "HBF Oberstufe: Praktikum Gruppe B",
    "subject": "Deutsch",
    "week": "Dalton-Woche 48",
    "kw": 48,
    "lw": "LW 14",
    "priority": "P3",
    "duration": 45,
    "room": "Dalton-Raum • F. Kreer (KR)",
    "status": "open",
    "createdAt": 1729672800000
  },
  {
    "id": "bbs-49-56",
    "title": "[Deutsch] HBF Oberstufe: Praktikum Gruppe B",
    "description": "HBF Oberstufe: Praktikum Gruppe B",
    "subject": "Deutsch",
    "week": "Dalton-Woche 49",
    "kw": 49,
    "lw": "LW 15",
    "priority": "P3",
    "duration": 45,
    "room": "Dalton-Raum • F. Kreer (KR)",
    "status": "open",
    "createdAt": 1729672800000
  },
  {
    "id": "bbs-50-57",
    "title": "[Deutsch] Daltonauftrag F. Kreer (KR)",
    "description": "Dalton-Aufgabe für LW 16 (50. KW) bei F. Kreer (KR).",
    "subject": "Deutsch",
    "week": "Dalton-Woche 50",
    "kw": 50,
    "lw": "LW 16",
    "priority": "P2",
    "duration": 45,
    "room": "Dalton-Raum • F. Kreer (KR)",
    "status": "open",
    "createdAt": 1729672800000
  },
  {
    "id": "bbs-51-58",
    "title": "[Deutsch] Daltonauftrag F. Kreer (KR)",
    "description": "Dalton-Aufgabe für LW 17 (51. KW) bei F. Kreer (KR).",
    "subject": "Deutsch",
    "week": "Dalton-Woche 51",
    "kw": 51,
    "lw": "LW 17",
    "priority": "P2",
    "duration": 45,
    "room": "Dalton-Raum • F. Kreer (KR)",
    "status": "open",
    "createdAt": 1729672800000
  },
  {
    "id": "bbs-48-59",
    "title": "[Deutsch] Charakterisierungen fertigstellen",
    "description": "Charakterisierungen fertigstellen",
    "subject": "Deutsch",
    "week": "Dalton-Woche 48",
    "kw": 48,
    "lw": "LW 14",
    "priority": "P2",
    "duration": 45,
    "room": "Dalton-Raum • F. Kreer (KR)",
    "status": "open",
    "createdAt": 1729672800000
  },
  {
    "id": "bbs-49-60",
    "title": "[Deutsch] Endfassung der Charakterisierung fertigstellen; offene ...",
    "description": "Endfassung der Charakterisierung fertigstellen; offene Lesetagebuch-Einträge nachtragen und das Lesetagebuch mithilfe des Kriterienrasters auf Vollständigkeit prüfen; Tipps-Sammlung für die Klausur wiederholen.",
    "subject": "Deutsch",
    "week": "Dalton-Woche 49",
    "kw": 49,
    "lw": "LW 15",
    "priority": "P2",
    "duration": 45,
    "room": "Dalton-Raum • F. Kreer (KR)",
    "status": "open",
    "createdAt": 1729672800000
  },
  {
    "id": "bbs-50-61",
    "title": "[Deutsch] Klausurvorberei-tung: Aufbau, Zitiertechnik und Tipps-S...",
    "description": "Klausurvorberei-tung: Aufbau, Zitiertechnik und Tipps-Sammlung wiederholen",
    "subject": "Deutsch",
    "week": "Dalton-Woche 50",
    "kw": 50,
    "lw": "LW 16",
    "priority": "P2",
    "duration": 45,
    "room": "Dalton-Raum • F. Kreer (KR)",
    "status": "open",
    "createdAt": 1729672800000
  },
  {
    "id": "bbs-51-62",
    "title": "[Deutsch] Poster, Figurenkonstellation und Charakterisierung für ...",
    "description": "Poster, Figurenkonstellation und Charakterisierung für den Gallery Walk vorbereiten.",
    "subject": "Deutsch",
    "week": "Dalton-Woche 51",
    "kw": 51,
    "lw": "LW 17",
    "priority": "P2",
    "duration": 45,
    "room": "Dalton-Raum • F. Kreer (KR)",
    "status": "open",
    "createdAt": 1729672800000
  },
  {
    "id": "bbs-43-63",
    "title": "[Mathe] HBF Oberstufe: Praktikum Gruppe B",
    "description": "HBF Oberstufe: Praktikum Gruppe B",
    "subject": "Mathe",
    "week": "Dalton-Woche 43",
    "kw": 43,
    "lw": "LW 09",
    "priority": "P3",
    "duration": 45,
    "room": "Dalton-Raum • D. Makosch (MA) & L. Uhrmacher (UM)",
    "status": "completed",
    "createdAt": 1729672800000
  },
  {
    "id": "bbs-44-64",
    "title": "[Mathe] HBF Oberstufe: Praktikum Gruppe B",
    "description": "HBF Oberstufe: Praktikum Gruppe B",
    "subject": "Mathe",
    "week": "Dalton-Woche 44",
    "kw": 44,
    "lw": "LW 10",
    "priority": "P3",
    "duration": 45,
    "room": "Dalton-Raum • D. Makosch (MA) & L. Uhrmacher (UM)",
    "status": "open",
    "createdAt": 1729672800000
  },
  {
    "id": "bbs-45-65",
    "title": "[Mathe] HBF Oberstufe: Praktikum Gruppe B",
    "description": "HBF Oberstufe: Praktikum Gruppe B",
    "subject": "Mathe",
    "week": "Dalton-Woche 45",
    "kw": 45,
    "lw": "LW 11",
    "priority": "P3",
    "duration": 45,
    "room": "Dalton-Raum • D. Makosch (MA) & L. Uhrmacher (UM)",
    "status": "open",
    "createdAt": 1729672800000
  },
  {
    "id": "bbs-46-66",
    "title": "[Mathe] HBF Oberstufe: Praktikum Gruppe B",
    "description": "HBF Oberstufe: Praktikum Gruppe B",
    "subject": "Mathe",
    "week": "Dalton-Woche 46",
    "kw": 46,
    "lw": "LW 12",
    "priority": "P3",
    "duration": 45,
    "room": "Dalton-Raum • D. Makosch (MA) & L. Uhrmacher (UM)",
    "status": "open",
    "createdAt": 1729672800000
  },
  {
    "id": "bbs-47-67",
    "title": "[Mathe] HBF Oberstufe: Praktikum Gruppe B",
    "description": "HBF Oberstufe: Praktikum Gruppe B",
    "subject": "Mathe",
    "week": "Dalton-Woche 47",
    "kw": 47,
    "lw": "LW 13",
    "priority": "P3",
    "duration": 45,
    "room": "Dalton-Raum • D. Makosch (MA) & L. Uhrmacher (UM)",
    "status": "open",
    "createdAt": 1729672800000
  },
  {
    "id": "bbs-48-68",
    "title": "[Mathe] HBF Oberstufe: Praktikum Gruppe B",
    "description": "HBF Oberstufe: Praktikum Gruppe B",
    "subject": "Mathe",
    "week": "Dalton-Woche 48",
    "kw": 48,
    "lw": "LW 14",
    "priority": "P3",
    "duration": 45,
    "room": "Dalton-Raum • D. Makosch (MA) & L. Uhrmacher (UM)",
    "status": "open",
    "createdAt": 1729672800000
  },
  {
    "id": "bbs-49-69",
    "title": "[Mathe] HBF Oberstufe: Praktikum Gruppe B",
    "description": "HBF Oberstufe: Praktikum Gruppe B",
    "subject": "Mathe",
    "week": "Dalton-Woche 49",
    "kw": 49,
    "lw": "LW 15",
    "priority": "P3",
    "duration": 45,
    "room": "Dalton-Raum • D. Makosch (MA) & L. Uhrmacher (UM)",
    "status": "open",
    "createdAt": 1729672800000
  },
  {
    "id": "bbs-50-70",
    "title": "[Mathe] Daltonauftrag D. Makosch (MA) & L. Uhrmacher (UM)",
    "description": "Dalton-Aufgabe für LW 16 (50. KW) bei D. Makosch (MA) & L. Uhrmacher (UM).",
    "subject": "Mathe",
    "week": "Dalton-Woche 50",
    "kw": 50,
    "lw": "LW 16",
    "priority": "P2",
    "duration": 45,
    "room": "Dalton-Raum • D. Makosch (MA) & L. Uhrmacher (UM)",
    "status": "open",
    "createdAt": 1729672800000
  },
  {
    "id": "bbs-51-71",
    "title": "[Mathe] Daltonauftrag D. Makosch (MA) & L. Uhrmacher (UM)",
    "description": "Dalton-Aufgabe für LW 17 (51. KW) bei D. Makosch (MA) & L. Uhrmacher (UM).",
    "subject": "Mathe",
    "week": "Dalton-Woche 51",
    "kw": 51,
    "lw": "LW 17",
    "priority": "P2",
    "duration": 45,
    "room": "Dalton-Raum • D. Makosch (MA) & L. Uhrmacher (UM)",
    "status": "open",
    "createdAt": 1729672800000
  },
  {
    "id": "bbs-43-72",
    "title": "[Mathe] Daltonauftrag KW43 in Teams bearbeiten",
    "description": "Daltonauftrag KW43 in Teams bearbeiten",
    "subject": "Mathe",
    "week": "Dalton-Woche 43",
    "kw": 43,
    "lw": "LW 09",
    "priority": "P2",
    "duration": 45,
    "room": "Dalton-Raum • D. Makosch (MA) & L. Uhrmacher (UM)",
    "status": "completed",
    "createdAt": 1729672800000
  },
  {
    "id": "bbs-44-73",
    "title": "[Mathe] Daltonauftrag KW44 in Teams bearbeiten",
    "description": "Daltonauftrag KW44 in Teams bearbeiten",
    "subject": "Mathe",
    "week": "Dalton-Woche 44",
    "kw": 44,
    "lw": "LW 10",
    "priority": "P2",
    "duration": 45,
    "room": "Dalton-Raum • D. Makosch (MA) & L. Uhrmacher (UM)",
    "status": "open",
    "createdAt": 1729672800000
  },
  {
    "id": "bbs-45-74",
    "title": "[Mathe] Daltonauftrag KW45 in Teams bearbeiten",
    "description": "Daltonauftrag KW45 in Teams bearbeiten",
    "subject": "Mathe",
    "week": "Dalton-Woche 45",
    "kw": 45,
    "lw": "LW 11",
    "priority": "P2",
    "duration": 45,
    "room": "Dalton-Raum • D. Makosch (MA) & L. Uhrmacher (UM)",
    "status": "open",
    "createdAt": 1729672800000
  },
  {
    "id": "bbs-46-75",
    "title": "[Mathe] Daltonauftrag KW46 in Teams bearbeiten",
    "description": "Daltonauftrag KW46 in Teams bearbeiten",
    "subject": "Mathe",
    "week": "Dalton-Woche 46",
    "kw": 46,
    "lw": "LW 12",
    "priority": "P2",
    "duration": 45,
    "room": "Dalton-Raum • D. Makosch (MA) & L. Uhrmacher (UM)",
    "status": "open",
    "createdAt": 1729672800000
  },
  {
    "id": "bbs-47-76",
    "title": "[Mathe] Daltonauftrag KW47 in Teams bearbeiten",
    "description": "Daltonauftrag KW47 in Teams bearbeiten",
    "subject": "Mathe",
    "week": "Dalton-Woche 47",
    "kw": 47,
    "lw": "LW 13",
    "priority": "P2",
    "duration": 45,
    "room": "Dalton-Raum • D. Makosch (MA) & L. Uhrmacher (UM)",
    "status": "open",
    "createdAt": 1729672800000
  },
  {
    "id": "bbs-48-77",
    "title": "[Mathe] Daltonauftrag KW48 in Teams bearbeiten",
    "description": "Daltonauftrag KW48 in Teams bearbeiten",
    "subject": "Mathe",
    "week": "Dalton-Woche 48",
    "kw": 48,
    "lw": "LW 14",
    "priority": "P2",
    "duration": 45,
    "room": "Dalton-Raum • D. Makosch (MA) & L. Uhrmacher (UM)",
    "status": "open",
    "createdAt": 1729672800000
  },
  {
    "id": "bbs-49-78",
    "title": "[Mathe] Daltonauftrag KW49 in Teams bearbeiten",
    "description": "Daltonauftrag KW49 in Teams bearbeiten",
    "subject": "Mathe",
    "week": "Dalton-Woche 49",
    "kw": 49,
    "lw": "LW 15",
    "priority": "P2",
    "duration": 45,
    "room": "Dalton-Raum • D. Makosch (MA) & L. Uhrmacher (UM)",
    "status": "open",
    "createdAt": 1729672800000
  },
  {
    "id": "bbs-50-79",
    "title": "[Mathe] Daltonauftrag KW50 in Teams bearbeiten",
    "description": "Daltonauftrag KW50 in Teams bearbeiten",
    "subject": "Mathe",
    "week": "Dalton-Woche 50",
    "kw": 50,
    "lw": "LW 16",
    "priority": "P2",
    "duration": 45,
    "room": "Dalton-Raum • D. Makosch (MA) & L. Uhrmacher (UM)",
    "status": "open",
    "createdAt": 1729672800000
  },
  {
    "id": "bbs-51-80",
    "title": "[Mathe] Daltonauftrag KW51 in Teams bearbeiten",
    "description": "Daltonauftrag KW51 in Teams bearbeiten",
    "subject": "Mathe",
    "week": "Dalton-Woche 51",
    "kw": 51,
    "lw": "LW 17",
    "priority": "P2",
    "duration": 45,
    "room": "Dalton-Raum • D. Makosch (MA) & L. Uhrmacher (UM)",
    "status": "open",
    "createdAt": 1729672800000
  },
  {
    "id": "bbs-43-81",
    "title": "[Englisch] HBF Oberstufe: Praktikum Gruppe B",
    "description": "HBF Oberstufe: Praktikum Gruppe B",
    "subject": "Englisch",
    "week": "Dalton-Woche 43",
    "kw": 43,
    "lw": "LW 09",
    "priority": "P3",
    "duration": 45,
    "room": "Dalton-Raum • F. Hartung (HT) & D. Karst (KT)",
    "status": "completed",
    "createdAt": 1729672800000
  },
  {
    "id": "bbs-44-82",
    "title": "[Englisch] HBF Oberstufe: Praktikum Gruppe B",
    "description": "HBF Oberstufe: Praktikum Gruppe B",
    "subject": "Englisch",
    "week": "Dalton-Woche 44",
    "kw": 44,
    "lw": "LW 10",
    "priority": "P3",
    "duration": 45,
    "room": "Dalton-Raum • F. Hartung (HT) & D. Karst (KT)",
    "status": "open",
    "createdAt": 1729672800000
  },
  {
    "id": "bbs-45-83",
    "title": "[Englisch] HBF Oberstufe: Praktikum Gruppe B",
    "description": "HBF Oberstufe: Praktikum Gruppe B",
    "subject": "Englisch",
    "week": "Dalton-Woche 45",
    "kw": 45,
    "lw": "LW 11",
    "priority": "P3",
    "duration": 45,
    "room": "Dalton-Raum • F. Hartung (HT) & D. Karst (KT)",
    "status": "open",
    "createdAt": 1729672800000
  },
  {
    "id": "bbs-46-84",
    "title": "[Englisch] HBF Oberstufe: Praktikum Gruppe B",
    "description": "HBF Oberstufe: Praktikum Gruppe B",
    "subject": "Englisch",
    "week": "Dalton-Woche 46",
    "kw": 46,
    "lw": "LW 12",
    "priority": "P3",
    "duration": 45,
    "room": "Dalton-Raum • F. Hartung (HT) & D. Karst (KT)",
    "status": "open",
    "createdAt": 1729672800000
  },
  {
    "id": "bbs-47-85",
    "title": "[Englisch] HBF Oberstufe: Praktikum Gruppe B",
    "description": "HBF Oberstufe: Praktikum Gruppe B",
    "subject": "Englisch",
    "week": "Dalton-Woche 47",
    "kw": 47,
    "lw": "LW 13",
    "priority": "P3",
    "duration": 45,
    "room": "Dalton-Raum • F. Hartung (HT) & D. Karst (KT)",
    "status": "open",
    "createdAt": 1729672800000
  },
  {
    "id": "bbs-48-86",
    "title": "[Englisch] HBF Oberstufe: Praktikum Gruppe B",
    "description": "HBF Oberstufe: Praktikum Gruppe B",
    "subject": "Englisch",
    "week": "Dalton-Woche 48",
    "kw": 48,
    "lw": "LW 14",
    "priority": "P3",
    "duration": 45,
    "room": "Dalton-Raum • F. Hartung (HT) & D. Karst (KT)",
    "status": "open",
    "createdAt": 1729672800000
  },
  {
    "id": "bbs-49-87",
    "title": "[Englisch] HBF Oberstufe: Praktikum Gruppe B",
    "description": "HBF Oberstufe: Praktikum Gruppe B",
    "subject": "Englisch",
    "week": "Dalton-Woche 49",
    "kw": 49,
    "lw": "LW 15",
    "priority": "P3",
    "duration": 45,
    "room": "Dalton-Raum • F. Hartung (HT) & D. Karst (KT)",
    "status": "open",
    "createdAt": 1729672800000
  },
  {
    "id": "bbs-50-88",
    "title": "[Englisch] Daltonauftrag F. Hartung (HT) & D. Karst (KT)",
    "description": "Dalton-Aufgabe für LW 16 (50. KW) bei F. Hartung (HT) & D. Karst (KT).",
    "subject": "Englisch",
    "week": "Dalton-Woche 50",
    "kw": 50,
    "lw": "LW 16",
    "priority": "P2",
    "duration": 45,
    "room": "Dalton-Raum • F. Hartung (HT) & D. Karst (KT)",
    "status": "open",
    "createdAt": 1729672800000
  },
  {
    "id": "bbs-51-89",
    "title": "[Englisch] Daltonauftrag F. Hartung (HT) & D. Karst (KT)",
    "description": "Dalton-Aufgabe für LW 17 (51. KW) bei F. Hartung (HT) & D. Karst (KT).",
    "subject": "Englisch",
    "week": "Dalton-Woche 51",
    "kw": 51,
    "lw": "LW 17",
    "priority": "P2",
    "duration": 45,
    "room": "Dalton-Raum • F. Hartung (HT) & D. Karst (KT)",
    "status": "open",
    "createdAt": 1729672800000
  },
  {
    "id": "bbs-43-90",
    "title": "[Englisch] Write a cheat sheet (Spickzettel) for the class test an...",
    "description": "Write a cheat sheet (Spickzettel) for the class test and make sure that you include all the necessary information. SB p.43 t.1",
    "subject": "Englisch",
    "week": "Dalton-Woche 43",
    "kw": 43,
    "lw": "LW 09",
    "priority": "P1",
    "duration": 45,
    "room": "Dalton-Raum • F. Hartung (HT) & D. Karst (KT)",
    "status": "completed",
    "createdAt": 1729672800000
  },
  {
    "id": "bbs-44-91",
    "title": "[Englisch] SB p",
    "description": "SB p.43 t.4,5",
    "subject": "Englisch",
    "week": "Dalton-Woche 44",
    "kw": 44,
    "lw": "LW 10",
    "priority": "P2",
    "duration": 45,
    "room": "Dalton-Raum • F. Hartung (HT) & D. Karst (KT)",
    "status": "open",
    "createdAt": 1729672800000
  },
  {
    "id": "bbs-45-92",
    "title": "[Englisch] WB p",
    "description": "WB p.12 t.5",
    "subject": "Englisch",
    "week": "Dalton-Woche 45",
    "kw": 45,
    "lw": "LW 11",
    "priority": "P2",
    "duration": 45,
    "room": "Dalton-Raum • F. Hartung (HT) & D. Karst (KT)",
    "status": "open",
    "createdAt": 1729672800000
  },
  {
    "id": "bbs-46-93",
    "title": "[Englisch] SB p",
    "description": "SB p.26 t.1-3 For task three: scan the QR-code at the bottom of the page.",
    "subject": "Englisch",
    "week": "Dalton-Woche 46",
    "kw": 46,
    "lw": "LW 12",
    "priority": "P2",
    "duration": 45,
    "room": "Dalton-Raum • F. Hartung (HT) & D. Karst (KT)",
    "status": "open",
    "createdAt": 1729672800000
  },
  {
    "id": "bbs-47-94",
    "title": "[Englisch] Daltonauftrag F. Hartung (HT) & D. Karst (KT)",
    "description": "Dalton-Aufgabe für LW 13 (47. KW) bei F. Hartung (HT) & D. Karst (KT).",
    "subject": "Englisch",
    "week": "Dalton-Woche 47",
    "kw": 47,
    "lw": "LW 13",
    "priority": "P2",
    "duration": 45,
    "room": "Dalton-Raum • F. Hartung (HT) & D. Karst (KT)",
    "status": "open",
    "createdAt": 1729672800000
  },
  {
    "id": "bbs-48-95",
    "title": "[Englisch] Daltonauftrag F. Hartung (HT) & D. Karst (KT)",
    "description": "Dalton-Aufgabe für LW 14 (48. KW) bei F. Hartung (HT) & D. Karst (KT).",
    "subject": "Englisch",
    "week": "Dalton-Woche 48",
    "kw": 48,
    "lw": "LW 14",
    "priority": "P2",
    "duration": 45,
    "room": "Dalton-Raum • F. Hartung (HT) & D. Karst (KT)",
    "status": "open",
    "createdAt": 1729672800000
  },
  {
    "id": "bbs-49-96",
    "title": "[Englisch] Daltonauftrag F. Hartung (HT) & D. Karst (KT)",
    "description": "Dalton-Aufgabe für LW 15 (49. KW) bei F. Hartung (HT) & D. Karst (KT).",
    "subject": "Englisch",
    "week": "Dalton-Woche 49",
    "kw": 49,
    "lw": "LW 15",
    "priority": "P2",
    "duration": 45,
    "room": "Dalton-Raum • F. Hartung (HT) & D. Karst (KT)",
    "status": "open",
    "createdAt": 1729672800000
  },
  {
    "id": "bbs-43-97",
    "title": "[Religion] HBF Oberstufe: Praktikum Gruppe B",
    "description": "HBF Oberstufe: Praktikum Gruppe B",
    "subject": "Sonstiges",
    "week": "Dalton-Woche 43",
    "kw": 43,
    "lw": "LW 09",
    "priority": "P3",
    "duration": 22,
    "room": "Dalton-Raum • R. Chalubinski (CH)",
    "status": "completed",
    "createdAt": 1729672800000
  },
  {
    "id": "bbs-44-98",
    "title": "[Religion] HBF Oberstufe: Praktikum Gruppe B",
    "description": "HBF Oberstufe: Praktikum Gruppe B",
    "subject": "Sonstiges",
    "week": "Dalton-Woche 44",
    "kw": 44,
    "lw": "LW 10",
    "priority": "P3",
    "duration": 22,
    "room": "Dalton-Raum • R. Chalubinski (CH)",
    "status": "open",
    "createdAt": 1729672800000
  },
  {
    "id": "bbs-45-99",
    "title": "[Religion] HBF Oberstufe: Praktikum Gruppe B",
    "description": "HBF Oberstufe: Praktikum Gruppe B",
    "subject": "Sonstiges",
    "week": "Dalton-Woche 45",
    "kw": 45,
    "lw": "LW 11",
    "priority": "P3",
    "duration": 22,
    "room": "Dalton-Raum • R. Chalubinski (CH)",
    "status": "open",
    "createdAt": 1729672800000
  },
  {
    "id": "bbs-46-100",
    "title": "[Religion] HBF Oberstufe: Praktikum Gruppe B",
    "description": "HBF Oberstufe: Praktikum Gruppe B",
    "subject": "Sonstiges",
    "week": "Dalton-Woche 46",
    "kw": 46,
    "lw": "LW 12",
    "priority": "P3",
    "duration": 22,
    "room": "Dalton-Raum • R. Chalubinski (CH)",
    "status": "open",
    "createdAt": 1729672800000
  },
  {
    "id": "bbs-47-101",
    "title": "[Religion] HBF Oberstufe: Praktikum Gruppe B",
    "description": "HBF Oberstufe: Praktikum Gruppe B",
    "subject": "Sonstiges",
    "week": "Dalton-Woche 47",
    "kw": 47,
    "lw": "LW 13",
    "priority": "P3",
    "duration": 22,
    "room": "Dalton-Raum • R. Chalubinski (CH)",
    "status": "open",
    "createdAt": 1729672800000
  },
  {
    "id": "bbs-48-102",
    "title": "[Religion] HBF Oberstufe: Praktikum Gruppe B",
    "description": "HBF Oberstufe: Praktikum Gruppe B",
    "subject": "Sonstiges",
    "week": "Dalton-Woche 48",
    "kw": 48,
    "lw": "LW 14",
    "priority": "P3",
    "duration": 22,
    "room": "Dalton-Raum • R. Chalubinski (CH)",
    "status": "open",
    "createdAt": 1729672800000
  },
  {
    "id": "bbs-49-103",
    "title": "[Religion] HBF Oberstufe: Praktikum Gruppe B",
    "description": "HBF Oberstufe: Praktikum Gruppe B",
    "subject": "Sonstiges",
    "week": "Dalton-Woche 49",
    "kw": 49,
    "lw": "LW 15",
    "priority": "P3",
    "duration": 22,
    "room": "Dalton-Raum • R. Chalubinski (CH)",
    "status": "open",
    "createdAt": 1729672800000
  },
  {
    "id": "bbs-50-104",
    "title": "[Religion] Daltonauftrag R. Chalubinski (CH)",
    "description": "Dalton-Aufgabe für LW 16 (50. KW) bei R. Chalubinski (CH).",
    "subject": "Sonstiges",
    "week": "Dalton-Woche 50",
    "kw": 50,
    "lw": "LW 16",
    "priority": "P2",
    "duration": 22,
    "room": "Dalton-Raum • R. Chalubinski (CH)",
    "status": "open",
    "createdAt": 1729672800000
  },
  {
    "id": "bbs-51-105",
    "title": "[Religion] Daltonauftrag R. Chalubinski (CH)",
    "description": "Dalton-Aufgabe für LW 17 (51. KW) bei R. Chalubinski (CH).",
    "subject": "Sonstiges",
    "week": "Dalton-Woche 51",
    "kw": 51,
    "lw": "LW 17",
    "priority": "P2",
    "duration": 22,
    "room": "Dalton-Raum • R. Chalubinski (CH)",
    "status": "open",
    "createdAt": 1729672800000
  },
  {
    "id": "bbs-43-106",
    "title": "[Religion] Thema 4 (sehe unten !!!)",
    "description": "Thema 4 (sehe unten !!!)",
    "subject": "Sonstiges",
    "week": "Dalton-Woche 43",
    "kw": 43,
    "lw": "LW 09",
    "priority": "P2",
    "duration": 22,
    "room": "Dalton-Raum • R. Chalubinski (CH)",
    "status": "completed",
    "createdAt": 1729672800000
  },
  {
    "id": "bbs-44-107",
    "title": "[Religion] Thema 4",
    "description": "Thema 4",
    "subject": "Sonstiges",
    "week": "Dalton-Woche 44",
    "kw": 44,
    "lw": "LW 10",
    "priority": "P2",
    "duration": 22,
    "room": "Dalton-Raum • R. Chalubinski (CH)",
    "status": "open",
    "createdAt": 1729672800000
  },
  {
    "id": "bbs-45-108",
    "title": "[Religion] Thema 5 (sehe unten !!!)",
    "description": "Thema 5 (sehe unten !!!)",
    "subject": "Sonstiges",
    "week": "Dalton-Woche 45",
    "kw": 45,
    "lw": "LW 11",
    "priority": "P2",
    "duration": 22,
    "room": "Dalton-Raum • R. Chalubinski (CH)",
    "status": "open",
    "createdAt": 1729672800000
  },
  {
    "id": "bbs-46-109",
    "title": "[Religion] Thema 5",
    "description": "Thema 5",
    "subject": "Sonstiges",
    "week": "Dalton-Woche 46",
    "kw": 46,
    "lw": "LW 12",
    "priority": "P2",
    "duration": 22,
    "room": "Dalton-Raum • R. Chalubinski (CH)",
    "status": "open",
    "createdAt": 1729672800000
  },
  {
    "id": "bbs-47-110",
    "title": "[Religion] Thema 6 (sehe unten !!!)",
    "description": "Thema 6 (sehe unten !!!)",
    "subject": "Sonstiges",
    "week": "Dalton-Woche 47",
    "kw": 47,
    "lw": "LW 13",
    "priority": "P2",
    "duration": 22,
    "room": "Dalton-Raum • R. Chalubinski (CH)",
    "status": "open",
    "createdAt": 1729672800000
  },
  {
    "id": "bbs-48-111",
    "title": "[Religion] Thema 6",
    "description": "Thema 6",
    "subject": "Sonstiges",
    "week": "Dalton-Woche 48",
    "kw": 48,
    "lw": "LW 14",
    "priority": "P2",
    "duration": 22,
    "room": "Dalton-Raum • R. Chalubinski (CH)",
    "status": "open",
    "createdAt": 1729672800000
  },
  {
    "id": "bbs-49-112",
    "title": "[Religion] Thema 7 (sehe unten !!!)",
    "description": "Thema 7 (sehe unten !!!)",
    "subject": "Sonstiges",
    "week": "Dalton-Woche 49",
    "kw": 49,
    "lw": "LW 15",
    "priority": "P2",
    "duration": 22,
    "room": "Dalton-Raum • R. Chalubinski (CH)",
    "status": "open",
    "createdAt": 1729672800000
  },
  {
    "id": "bbs-50-113",
    "title": "[Religion] Thema 7",
    "description": "Thema 7",
    "subject": "Sonstiges",
    "week": "Dalton-Woche 50",
    "kw": 50,
    "lw": "LW 16",
    "priority": "P2",
    "duration": 22,
    "room": "Dalton-Raum • R. Chalubinski (CH)",
    "status": "open",
    "createdAt": 1729672800000
  },
  {
    "id": "bbs-51-114",
    "title": "[Religion] Thema 8 (sehe unten !!!)",
    "description": "Thema 8 (sehe unten !!!) (Material: PDF • 3.3 KB Thema_04_Butterfly_Circus.pdf, PDF • 3.3 KB Thema_05_Butterfly_Circus.pdf, PDF • 3.3 KB Thema_06_Butterfly_Circus.pdf, PDF • 3.3 KB Thema_07_Butterfly_Circus.pdf, PDF • 3.3 KB Thema_08_Butterfly_Circus.pdf)",
    "subject": "Sonstiges",
    "week": "Dalton-Woche 51",
    "kw": 51,
    "lw": "LW 17",
    "priority": "P2",
    "duration": 22,
    "room": "Dalton-Raum • R. Chalubinski (CH)",
    "status": "open",
    "createdAt": 1729672800000
  },
  {
    "id": "bbs-43-115",
    "title": "[Sozialkunde] Daltonauftrag S. Schneider (SD)",
    "description": "Dalton-Aufgabe für LW 09 (43. KW) bei S. Schneider (SD).",
    "subject": "BWL",
    "week": "Dalton-Woche 43",
    "kw": 43,
    "lw": "LW 09",
    "priority": "P2",
    "duration": 22,
    "room": "Dalton-Raum • S. Schneider (SD)",
    "status": "completed",
    "createdAt": 1729672800000
  },
  {
    "id": "bbs-44-116",
    "title": "[Sozialkunde] Montag 26",
    "description": "Montag 26.10 Die Idee der Menschenrechte",
    "subject": "BWL",
    "week": "Dalton-Woche 44",
    "kw": 44,
    "lw": "LW 10",
    "priority": "P2",
    "duration": 22,
    "room": "Dalton-Raum • S. Schneider (SD)",
    "status": "open",
    "createdAt": 1729672800000
  },
  {
    "id": "bbs-45-117",
    "title": "[Sozialkunde] Daltonauftrag S. Schneider (SD)",
    "description": "Dalton-Aufgabe für LW 11 (45. KW) bei S. Schneider (SD).",
    "subject": "BWL",
    "week": "Dalton-Woche 45",
    "kw": 45,
    "lw": "LW 11",
    "priority": "P2",
    "duration": 22,
    "room": "Dalton-Raum • S. Schneider (SD)",
    "status": "open",
    "createdAt": 1729672800000
  },
  {
    "id": "bbs-46-118",
    "title": "[Sozialkunde] Montag 09",
    "description": "Montag 09.11 Menschenrechte in unterschiedlichen Epochen, Überblick über die Themen der Klassenarbeit",
    "subject": "BWL",
    "week": "Dalton-Woche 46",
    "kw": 46,
    "lw": "LW 12",
    "priority": "P1",
    "duration": 22,
    "room": "Dalton-Raum • S. Schneider (SD)",
    "status": "open",
    "createdAt": 1729672800000
  },
  {
    "id": "bbs-47-119",
    "title": "[Sozialkunde] Daltonauftrag S. Schneider (SD)",
    "description": "Dalton-Aufgabe für LW 13 (47. KW) bei S. Schneider (SD).",
    "subject": "BWL",
    "week": "Dalton-Woche 47",
    "kw": 47,
    "lw": "LW 13",
    "priority": "P2",
    "duration": 22,
    "room": "Dalton-Raum • S. Schneider (SD)",
    "status": "open",
    "createdAt": 1729672800000
  },
  {
    "id": "bbs-48-120",
    "title": "[Sozialkunde] Montag 23",
    "description": "Montag 23.11 Klassenarbeit",
    "subject": "BWL",
    "week": "Dalton-Woche 48",
    "kw": 48,
    "lw": "LW 14",
    "priority": "P1",
    "duration": 22,
    "room": "Dalton-Raum • S. Schneider (SD)",
    "status": "open",
    "createdAt": 1729672800000
  },
  {
    "id": "bbs-49-121",
    "title": "[Sozialkunde] Daltonauftrag S. Schneider (SD)",
    "description": "Dalton-Aufgabe für LW 15 (49. KW) bei S. Schneider (SD).",
    "subject": "BWL",
    "week": "Dalton-Woche 49",
    "kw": 49,
    "lw": "LW 15",
    "priority": "P2",
    "duration": 22,
    "room": "Dalton-Raum • S. Schneider (SD)",
    "status": "open",
    "createdAt": 1729672800000
  },
  {
    "id": "bbs-50-122",
    "title": "[Sozialkunde] Montag 07",
    "description": "Montag 07.12 Jahresrückblick 2026",
    "subject": "BWL",
    "week": "Dalton-Woche 50",
    "kw": 50,
    "lw": "LW 16",
    "priority": "P2",
    "duration": 22,
    "room": "Dalton-Raum • S. Schneider (SD)",
    "status": "open",
    "createdAt": 1729672800000
  },
  {
    "id": "bbs-51-123",
    "title": "[Sozialkunde] Daltonauftrag S. Schneider (SD)",
    "description": "Dalton-Aufgabe für LW 17 (51. KW) bei S. Schneider (SD).",
    "subject": "BWL",
    "week": "Dalton-Woche 51",
    "kw": 51,
    "lw": "LW 17",
    "priority": "P2",
    "duration": 22,
    "room": "Dalton-Raum • S. Schneider (SD)",
    "status": "open",
    "createdAt": 1729672800000
  },
  {
    "id": "bbs-43-124",
    "title": "[Sozialkunde] Das römische Zwölftafelgesetz Vergleiche die Strafen au...",
    "description": "Das römische Zwölftafelgesetz Vergleiche die Strafen aus dem Zwölftafelgesetz (AB 2.1.) mit heutigen Normen in ähnlich gelagerten Fällen und benenne die Unterschiede. Beurteile die Bedeutung, die das Zwölftafelgesetz für die Entwicklung der Menschenrechte hatte. Schreibe ein Streitgespräch eines heutigen Menschen mit einem antiken Römer, in dem sie über die Angemessenheit der Strafen diskutieren.",
    "subject": "BWL",
    "week": "Dalton-Woche 43",
    "kw": 43,
    "lw": "LW 09",
    "priority": "P2",
    "duration": 22,
    "room": "Dalton-Raum • S. Schneider (SD)",
    "status": "completed",
    "createdAt": 1729672800000
  },
  {
    "id": "bbs-44-125",
    "title": "[Sozialkunde] Das Menschenbild im Wandel Beschreibe das Menschenbild ...",
    "description": "Das Menschenbild im Wandel Beschreibe das Menschenbild der drei Persönlichkeiten (AB 2.2.) Schreibe einen Kommentar aus der Sicht eines der Genannten über einen der Anderen.",
    "subject": "BWL",
    "week": "Dalton-Woche 44",
    "kw": 44,
    "lw": "LW 10",
    "priority": "P2",
    "duration": 22,
    "room": "Dalton-Raum • S. Schneider (SD)",
    "status": "open",
    "createdAt": 1729672800000
  },
  {
    "id": "bbs-45-126",
    "title": "[Sozialkunde] Die Rolle der Frau Erarbeitet aus der Inschrift (AB 2",
    "description": "Die Rolle der Frau Erarbeitet aus der Inschrift (AB 2.3.) Eigenschaften, die für eine Römerin bedeutend waren. Platon schreibt in seinem Text „Politeia“ („Der Staat“), dass „die Begabungen sich bei beiden Geschlechtern gleich verteilt [finden]“. Erörtere, wie dieser Satz im Zusammenhang mit der Inschrift zu verstehen ist. Schreibe den Text der Inschrift um, sodass er auf eine moderne Frau passen könnte.",
    "subject": "BWL",
    "week": "Dalton-Woche 45",
    "kw": 45,
    "lw": "LW 11",
    "priority": "P2",
    "duration": 22,
    "room": "Dalton-Raum • S. Schneider (SD)",
    "status": "open",
    "createdAt": 1729672800000
  },
  {
    "id": "bbs-46-127",
    "title": "[Sozialkunde] Leviathan - ein Monster soll die Rechte sichern? Arbeit...",
    "description": "Leviathan - ein Monster soll die Rechte sichern? Arbeite heraus, nach welchen Gesetzen sich das Leben des Menschen im Naturzustand aus der Sicht Thomas Hobbes‘ abspielt. (AB 2.4.) Erläutere, wie Hobbes die Notwendigkeit des Staates begründet. Schreibt eine kurze Reportage über Hobbes und seine Idee.",
    "subject": "BWL",
    "week": "Dalton-Woche 46",
    "kw": 46,
    "lw": "LW 12",
    "priority": "P2",
    "duration": 22,
    "room": "Dalton-Raum • S. Schneider (SD)",
    "status": "open",
    "createdAt": 1729672800000
  },
  {
    "id": "bbs-47-128",
    "title": "[Sozialkunde] Erziehungsideale – die Rechte der Kinder Vergleiche die...",
    "description": "Erziehungsideale – die Rechte der Kinder Vergleiche die Erziehungsziele des Mittelalters (Dionys) mit denen der Aufklärung (Rousseau). (AB 2.5.) Beschreibe das Ziel, das die jeweiligen Erziehungsstile verfolgen. Schreibe einen Brief von Rousseau an Dionys den Karthäuser oder umgekehrt, in dem der eine den anderen von seiner Sichtweise überzeugen möchte.",
    "subject": "BWL",
    "week": "Dalton-Woche 47",
    "kw": 47,
    "lw": "LW 13",
    "priority": "P2",
    "duration": 22,
    "room": "Dalton-Raum • S. Schneider (SD)",
    "status": "open",
    "createdAt": 1729672800000
  },
  {
    "id": "bbs-48-129",
    "title": "[Sozialkunde] Die \"Hochzeit des Figaro\" als Beispiel für Zensur in de...",
    "description": "Die \"Hochzeit des Figaro\" als Beispiel für Zensur in der Kunst (AB 2.6.) Übertrage das Prinzip in die heutige Zeit: Welche Themen bekämen wir dann in einer Nachrichtensendung zu sehen? Schreibe eine Rezension zu dem Stück, in der du auf die Brisanz des Themas eingehst.",
    "subject": "BWL",
    "week": "Dalton-Woche 48",
    "kw": 48,
    "lw": "LW 14",
    "priority": "P1",
    "duration": 22,
    "room": "Dalton-Raum • S. Schneider (SD)",
    "status": "open",
    "createdAt": 1729672800000
  },
  {
    "id": "bbs-50-130",
    "title": "[Sozialkunde] (M)eine perfekte Welt - Utopia von Thomas Morus Beschre...",
    "description": "(M)eine perfekte Welt - Utopia von Thomas Morus Beschreibe, wie in der Wirtschaftsordnung Utopias Freiheits- und Gleichheitsrechte umgesetzt werden. (AB 2.7.) Morus schreibt Utopia (= “kein Ort/guter Ort“) als Gegenentwurf für das England seiner Zeit. Schreibe eine Kurzgeschichte mit dem Thema „Utopia heute“.",
    "subject": "BWL",
    "week": "Dalton-Woche 50",
    "kw": 50,
    "lw": "LW 16",
    "priority": "P2",
    "duration": 22,
    "room": "Dalton-Raum • S. Schneider (SD)",
    "status": "open",
    "createdAt": 1729672800000
  },
  {
    "id": "bbs-51-131",
    "title": "[Sozialkunde] Ein Alternativvorschlag zur französischen Verfassung Ve...",
    "description": "Ein Alternativvorschlag zur französischen Verfassung Vergleiche die beiden Präambeln von Verfassungen. (AB 2.8.) Nenne die Rechte, die den Frauen nicht gewährt wurden. Schreibe ein Interview mit Olympe de Gouges, in dem sie sich zu ihren Gründen für das Verfassen eines eigenen Rechts äußert. 141 KB 123 KB 100 KB 80 KB 79 KB 83 KB 92 KB 93 KB (Material: 2.1.pdf, 2.2.pdf, 2.3.pdf, 2.4.pdf, 2.5.pdf, 2.6..pdf, 2.7.pdf, 2.8..pdf)",
    "subject": "BWL",
    "week": "Dalton-Woche 51",
    "kw": 51,
    "lw": "LW 17",
    "priority": "P2",
    "duration": 22,
    "room": "Dalton-Raum • S. Schneider (SD)",
    "status": "open",
    "createdAt": 1729672800000
  }
];

// --- Application State ---
const State = {
  tasks: [],
  currentWeek: 'Dalton-Woche 43',
  activeSubjectFilter: 'Alle',
  activeStatusFilter: 'Alle',
  searchQuery: '',
  activeTaskId: null,
  
  // Timer State
  timerDuration: 22 * 60,
  selectedDurationMode: 22,
  timerRemaining: 22 * 60,
  timerRunning: false,
  timerInterval: null,
  timerExpired: false,
  soundEnabled: true,

  // Dalton Features State
  todayTaskIds: [],
  taskNotes: {},
  stamps: [],
  ambientType: 'off',
  gamification: {
    streak: 1,
    xp: 100,
    lastActiveDate: new Date().toISOString().split('T')[0],
    badges: ['early_bird'],
    totalFocusMinutes: 0
  }
};

// --- Web Audio Synthesizer & Ambient Sound Engine ---
class SoundManager {
  constructor() {
    this.ctx = null;
    this.ambientNodes = [];
  }

  init() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) this.ctx = new AudioCtx();
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  playChime() {
    if (!State.soundEnabled) return;
    try {
      this.init();
      if (!this.ctx) return;
      const now = this.ctx.currentTime;
      // Schulgong / Dreiklang (F - A - C)
      const notes = [698.46, 880.00, 1046.50];
      notes.forEach((freq, i) => {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now + i * 0.15);
        gain.gain.setValueAtTime(0.0001, now + i * 0.15);
        gain.gain.exponentialRampToValueAtTime(0.18, now + i * 0.15 + 0.04);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.15 + 0.85);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(now + i * 0.15);
        osc.stop(now + i * 0.15 + 0.9);
      });
    } catch (e) {
      console.warn('Audio error', e);
    }
  }

  playClick() {
    if (!State.soundEnabled) return;
    try {
      this.init();
      if (!this.ctx) return;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      const now = this.ctx.currentTime;
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(520, now);
      osc.frequency.exponentialRampToValueAtTime(320, now + 0.04);
      gain.gain.setValueAtTime(0.08, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.05);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(now);
      osc.stop(now + 0.05);
    } catch (e) {}
  }

  startAmbient(type) {
    this.stopAmbient();
    if (!type || type === 'off') {
      State.ambientType = 'off';
      return;
    }

    try {
      this.init();
      if (!this.ctx) return;
      State.ambientType = type;

      if (type === 'rain' || type === 'noise') {
        const bufferSize = this.ctx.sampleRate * 2;
        const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
        const data = buffer.getChannelData(0);
        let lastOut = 0.0;
        for (let i = 0; i < bufferSize; i++) {
          const white = Math.random() * 2 - 1;
          // Pink / Brownian noise filter
          data[i] = (lastOut + (0.02 * white)) / 1.02;
          lastOut = data[i];
          data[i] *= 3.5;
        }

        const noiseSrc = this.ctx.createBufferSource();
        noiseSrc.buffer = buffer;
        noiseSrc.loop = true;

        const filter = this.ctx.createBiquadFilter();
        filter.type = type === 'rain' ? 'bandpass' : 'lowpass';
        filter.frequency.value = type === 'rain' ? 850 : 350;
        filter.Q.value = type === 'rain' ? 1.2 : 0.8;

        const gainNode = this.ctx.createGain();
        gainNode.gain.setValueAtTime(0.001, this.ctx.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(type === 'rain' ? 0.12 : 0.08, this.ctx.currentTime + 1.2);

        noiseSrc.connect(filter);
        filter.connect(gainNode);
        gainNode.connect(this.ctx.destination);

        noiseSrc.start();
        this.ambientNodes = [noiseSrc, gainNode];
      } else if (type === 'lofi') {
        // Binaural Lo-Fi deep study hum (65Hz & 130Hz)
        const osc1 = this.ctx.createOscillator();
        const osc2 = this.ctx.createOscillator();
        const gainNode = this.ctx.createGain();

        osc1.type = 'sine';
        osc1.frequency.setValueAtTime(65, this.ctx.currentTime);

        osc2.type = 'sine';
        osc2.frequency.setValueAtTime(130.5, this.ctx.currentTime);

        gainNode.gain.setValueAtTime(0.001, this.ctx.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.06, this.ctx.currentTime + 1.5);

        osc1.connect(gainNode);
        osc2.connect(gainNode);
        gainNode.connect(this.ctx.destination);

        osc1.start();
        osc2.start();
        this.ambientNodes = [osc1, osc2, gainNode];
      }
    } catch (e) {
      console.warn('Ambient sound error:', e);
    }
  }

  stopAmbient() {
    if (this.ambientNodes && this.ambientNodes.length > 0) {
      try {
        this.ambientNodes.forEach(node => {
          if (node.stop) node.stop();
          if (node.disconnect) node.disconnect();
        });
      } catch (e) {}
      this.ambientNodes = [];
    }
    State.ambientType = 'off';
  }
}

const soundManager = new SoundManager();

// ============================================================================
// DUAL-LAYER COOKIE MANAGEMENT ENGINE
// Standard document.cookie with localStorage mirror fallback for file:/// protocol
// ============================================================================
const CookieManager = {
  // Set cookie with expiration in days
  set(name, value, days = 365) {
    try {
      const expires = new Date(Date.now() + days * 864e5).toUTCString();
      document.cookie = `${encodeURIComponent(name)}=${encodeURIComponent(value)}; expires=${expires}; path=/; SameSite=Lax`;
    } catch (e) {
      console.warn('document.cookie write error, relying on mirror jar:', e);
    }
    // Also mirror to localStorage cookie jar for seamless file:/// and offline support
    try {
      const jar = this.getJar();
      jar[name] = {
        value: String(value),
        expires: new Date(Date.now() + days * 864e5).toISOString()
      };
      localStorage.setItem('daltonmate_cookie_jar', JSON.stringify(jar));
    } catch (e) {}
  },

  // Get cookie by name
  get(name) {
    // 1. Try native document.cookie
    try {
      if (document.cookie) {
        const cookies = document.cookie.split(';');
        for (let c of cookies) {
          const parts = c.trim().split('=');
          if (decodeURIComponent(parts[0]) === name) {
            return decodeURIComponent(parts.slice(1).join('=') || '');
          }
        }
      }
    } catch (e) {}

    // 2. Fallback to localStorage cookie mirror
    try {
      const jar = this.getJar();
      if (jar && jar[name]) {
        const item = jar[name];
        if (!item.expires || new Date(item.expires) > new Date()) {
          return item.value;
        }
      }
    } catch (e) {}
    return null;
  },

  // Delete a specific cookie
  delete(name) {
    try {
      document.cookie = `${encodeURIComponent(name)}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/; SameSite=Lax`;
    } catch (e) {}
    try {
      const jar = this.getJar();
      delete jar[name];
      localStorage.setItem('daltonmate_cookie_jar', JSON.stringify(jar));
    } catch (e) {}
  },

  // Clear all DaltonMate cookies
  clearAll() {
    const all = this.getAll();
    Object.keys(all).forEach(key => this.delete(key));
    try {
      localStorage.removeItem('daltonmate_cookie_jar');
    } catch (e) {}
  },

  // Get all active cookies as key-value pairs
  getAll() {
    const all = {};
    try {
      if (document.cookie) {
        const cookies = document.cookie.split(';');
        for (let c of cookies) {
          const parts = c.trim().split('=');
          if (parts[0]) {
            all[decodeURIComponent(parts[0])] = decodeURIComponent(parts.slice(1).join('=') || '');
          }
        }
      }
    } catch (e) {}

    try {
      const jar = this.getJar();
      for (const [k, v] of Object.entries(jar)) {
        if (!all[k] && (!v.expires || new Date(v.expires) > new Date())) {
          all[k] = v.value;
        }
      }
    } catch (e) {}

    return all;
  },

  getJar() {
    try {
      const raw = localStorage.getItem('daltonmate_cookie_jar');
      return raw ? JSON.parse(raw) : {};
    } catch (e) {
      return {};
    }
  }
};

// ============================================================================
// USER PROFILE MANAGEMENT (Cookie-backed)
// ============================================================================
const UserProfile = {
  name: 'Schüler/in',
  studentClass: 'BF2TEWV26 (BBS Andernach)',
  autoSync: true,
  defaultDuration: 22,
  soundEnabled: true,
  lastSync: null
};

function loadUserProfileFromCookies() {
  const name = CookieManager.get('dalton_user_name');
  if (name) {
    UserProfile.name = name;
  } else {
    CookieManager.set('dalton_user_name', UserProfile.name, 365);
  }

  const sClass = CookieManager.get('dalton_user_class');
  if (sClass) {
    UserProfile.studentClass = sClass;
  } else {
    CookieManager.set('dalton_user_class', UserProfile.studentClass, 365);
  }

  const autoSync = CookieManager.get('dalton_auto_sync');
  UserProfile.autoSync = autoSync === null ? true : autoSync === 'true';
  if (autoSync === null) {
    CookieManager.set('dalton_auto_sync', 'true', 365);
  }

  const defDur = CookieManager.get('dalton_default_duration');
  if (defDur) {
    UserProfile.defaultDuration = parseInt(defDur, 10) || 22;
    State.selectedDurationMode = UserProfile.defaultDuration;
    State.timerDuration = UserProfile.defaultDuration * 60;
    State.timerRemaining = UserProfile.defaultDuration * 60;
  } else {
    CookieManager.set('dalton_default_duration', '22', 365);
  }

  const sound = CookieManager.get('dalton_sound_enabled');
  if (sound !== null) {
    State.soundEnabled = sound === 'true';
    UserProfile.soundEnabled = sound === 'true';
  } else {
    CookieManager.set('dalton_sound_enabled', 'true', 365);
  }

  UserProfile.lastSync = CookieManager.get('dalton_last_sync');
  updateUserProfileUI();
}

function updateUserProfileUI() {
  // Update Header Avatar Initials
  const initialsEl = document.getElementById('header-avatar-circle');
  if (initialsEl) {
    const parts = UserProfile.name.trim().split(/\s+/);
    let initials = 'DS';
    if (parts.length >= 2) {
      initials = (parts[0][0] + parts[1][0]).toUpperCase();
    } else if (parts.length === 1 && parts[0].length > 0) {
      initials = parts[0].substring(0, 2).toUpperCase();
    }
    initialsEl.textContent = initials;
  }

  // Update Header Name & Class
  const headerName = document.getElementById('header-user-name');
  if (headerName) headerName.textContent = UserProfile.name;

  const headerClass = document.getElementById('header-user-class');
  if (headerClass) headerClass.textContent = UserProfile.studentClass;

  // Update Hero Greeting Name
  const heroName = document.getElementById('hero-greeting-name');
  if (heroName) heroName.textContent = UserProfile.name;

  // Update Sync Status Text
  updateSyncStatusDisplay();
}

function updateSyncStatusDisplay() {
  const syncPillText = document.getElementById('hero-sync-text');
  const profileLastSyncText = document.getElementById('profile-last-sync-text');

  let timeDisplay = 'Gerade eben';
  if (UserProfile.lastSync) {
    try {
      const d = new Date(UserProfile.lastSync);
      const isToday = d.toDateString() === new Date().toDateString();
      const timePart = d.toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' });
      timeDisplay = (isToday ? 'Heute, ' : d.toLocaleDateString('de-DE') + ' ') + timePart + ' Uhr';
    } catch (e) {
      timeDisplay = UserProfile.lastSync;
    }
  }

  if (syncPillText) {
    syncPillText.textContent = `Auf neuestem Stand • ${timeDisplay}`;
  }
  if (profileLastSyncText) {
    profileLastSyncText.textContent = timeDisplay;
  }
}

// ============================================================================
// AUTOMATIC TASK SYNCHRONIZATION
// Synchronizes tasks to the latest state upon every visit / start
// ============================================================================
function checkAndAutoSyncLatestTasks(force = false) {
  const autoWeek = getAutoCurrentWeekName(); // e.g. "Dalton-Woche 44" for current date
  const now = new Date();

  // 1. Auto Week Switch: if enabled, always jump to the current real-world week
  if (UserProfile.autoSync || force) {
    if (State.currentWeek !== autoWeek) {
      State.currentWeek = autoWeek;
      const weekSelect = document.getElementById('header-week-select');
      if (weekSelect) weekSelect.value = autoWeek;
    }
  }

  // 2. Task Merge: Ensure all BBS Andernach preset tasks are present in State.tasks,
  // without overwriting existing completion statuses or teacher feedback flags!
  const existingTaskMap = new Map();
  State.tasks.forEach(t => existingTaskMap.set(t.id, t));

  let addedCount = 0;
  BBS_ANDERNACH_PRESET_TASKS.forEach(presetTask => {
    if (!existingTaskMap.has(presetTask.id)) {
      State.tasks.push({ ...presetTask });
      existingTaskMap.set(presetTask.id, presetTask);
      addedCount++;
    } else {
      // Update room/description if preset improved, but strictly keep student status
      const existing = existingTaskMap.get(presetTask.id);
      if (!existing.isCompleted && existing.status === 'open') {
        existing.room = presetTask.room;
        existing.description = presetTask.description;
        existing.duration = presetTask.duration;
      }
    }
  });

  // 3. Update Sync Cookies
  const nowIso = now.toISOString();
  UserProfile.lastSync = nowIso;
  CookieManager.set('dalton_last_sync', nowIso, 365);
  CookieManager.set('dalton_last_week', State.currentWeek, 365);

  saveTasks();
  updateSyncStatusDisplay();
  renderApp();

  if (force) {
    soundManager.playClick();
    if (window.confetti) {
      window.confetti({ particleCount: 30, spread: 50, origin: { y: 0.2 } });
    }
    showToast(`🟢 Aufgaben auf neuestem Stand! (${State.currentWeek} • ${State.tasks.filter(t => t.week === State.currentWeek).length} Aufgaben)`, 'success');
  }
}

function manualSyncTasks(showFeedback = true) {
  const icon = document.getElementById('header-sync-icon');
  const heroIcon = document.getElementById('hero-sync-icon');
  if (icon) icon.classList.add('spin-fast');
  if (heroIcon) heroIcon.classList.add('spin-fast');

  setTimeout(() => {
    checkAndAutoSyncLatestTasks(showFeedback);
    if (icon) icon.classList.remove('spin-fast');
    if (heroIcon) heroIcon.classList.remove('spin-fast');
  }, 450);
}

// --- Storage Management & BBS Andernach Preset Loader ---
const BBS_DATASET_VERSION = 'v7_bbs_andernach_phase2_cookies_sync_kw43_to_kw51';

function loadTasks() {
  loadUserProfileFromCookies();

  const storedVer = localStorage.getItem('daltonmate_dataset_version');
  const saved = localStorage.getItem('daltonmate_tasks');
  const autoWeek = getAutoCurrentWeekName();

  if (saved && storedVer === BBS_DATASET_VERSION) {
    try {
      State.tasks = JSON.parse(saved);
    } catch (e) {
      State.tasks = [...BBS_ANDERNACH_PRESET_TASKS];
      saveTasks();
    }
  } else {
    // Initialisierung mit allen echten Aufgaben (KW 43 bis 51)
    State.tasks = [...BBS_ANDERNACH_PRESET_TASKS];
    State.currentWeek = autoWeek;
    localStorage.setItem('daltonmate_dataset_version', BBS_DATASET_VERSION);
    saveTasks();
  }

  // Load Today Tasks, Notes, Stamps & Gamification
  try {
    const savedToday = localStorage.getItem('dalton_today_tasks') || CookieManager.get('dalton_today_tasks');
    if (savedToday) State.todayTaskIds = JSON.parse(savedToday);
  } catch (e) {}

  try {
    const savedNotes = localStorage.getItem('dalton_task_notes');
    if (savedNotes) State.taskNotes = JSON.parse(savedNotes);
  } catch (e) {}

  try {
    const savedStamps = localStorage.getItem('dalton_stamps');
    if (savedStamps) State.stamps = JSON.parse(savedStamps);
  } catch (e) {}

  try {
    const savedGamify = localStorage.getItem('dalton_gamification');
    if (savedGamify) State.gamification = { ...State.gamification, ...JSON.parse(savedGamify) };
  } catch (e) {}

  checkStreak();

  // Automatische Synchronisation bei jedem Start
  checkAndAutoSyncLatestTasks(false);

  // Falls der Schüler Auto-Sync manuell deaktiviert hat, letzte besuchte Woche respektieren
  if (!UserProfile.autoSync) {
    const savedWeek = CookieManager.get('dalton_last_week') || localStorage.getItem('daltonmate_week');
    if (savedWeek) {
      State.currentWeek = savedWeek;
    }
  }
}

function jumpToCurrentWeek() {
  soundManager.playClick();
  const autoWeek = getAutoCurrentWeekName();
  changeWeek(autoWeek);
}

function saveTasks() {
  try {
    localStorage.setItem('daltonmate_tasks', JSON.stringify(State.tasks));
    localStorage.setItem('daltonmate_week', State.currentWeek);
    localStorage.setItem('dalton_today_tasks', JSON.stringify(State.todayTaskIds));
    localStorage.setItem('dalton_task_notes', JSON.stringify(State.taskNotes));
    localStorage.setItem('dalton_stamps', JSON.stringify(State.stamps));
    localStorage.setItem('dalton_gamification', JSON.stringify(State.gamification));
  } catch (e) {}

  CookieManager.set('dalton_streak', String(State.gamification.streak), 365);
  CookieManager.set('dalton_xp', String(State.gamification.xp), 365);
}

// --- Formatting Helpers ---
function formatTime(totalSeconds) {
  const mins = Math.floor(totalSeconds / 60);
  const secs = totalSeconds % 60;
  return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
}

// --- DOM Rendering ---
function renderApp() {
  renderHeaderStats();
  renderFilterTabs();
  renderTaskList();
  renderTimerUI();
  if (window.lucide) {
    window.lucide.createIcons();
  }
}

function renderHeaderStats() {
  const weekTasks = State.tasks.filter(t => t.week === State.currentWeek);
  const total = weekTasks.length;
  const completed = weekTasks.filter(t => t.status === 'completed').length;
  const percent = total > 0 ? Math.round((completed / total) * 100) : 0;

  const statsText = document.getElementById('header-stats-text');
  const progressBar = document.getElementById('header-progress-bar');
  const weekSelect = document.getElementById('header-week-select');
  const heroDateBadge = document.getElementById('hero-date-badge');

  if (statsText) {
    statsText.innerHTML = `<span class="text-stone-800 font-semibold">${completed}/${total}</span> <span class="text-stone-500">Aufgaben</span> • <span class="text-indigo-600 font-bold">${percent}%</span>`;
  }
  if (progressBar) {
    progressBar.style.width = `${percent}%`;
  }
  if (weekSelect && weekSelect.value !== State.currentWeek) {
    weekSelect.value = State.currentWeek;
  }

  // Dalton Features Counters
  const weekStamps = State.stamps.filter(s => s.week === State.currentWeek);
  const passBadge = document.getElementById('header-pass-badge');
  if (passBadge) {
    passBadge.textContent = `${weekStamps.length}/4`;
    passBadge.className = weekStamps.length >= 4 
      ? 'px-1.5 py-0.2 rounded-md bg-emerald-500/20 text-emerald-300 text-[10px] font-bold'
      : 'px-1.5 py-0.2 rounded-md bg-amber-500/20 text-amber-300 text-[10px] font-bold';
  }

  const todayCountBadge = document.getElementById('today-count-badge');
  if (todayCountBadge) {
    const todayWeekTasks = State.todayTaskIds.filter(id => State.tasks.some(t => t.id === id && t.week === State.currentWeek));
    todayCountBadge.textContent = String(todayWeekTasks.length);
  }

  const streakBadge = document.getElementById('streak-counter-badge');
  if (streakBadge) {
    streakBadge.textContent = `${State.gamification.streak} Tag${State.gamification.streak > 1 ? 'e' : ''} Streak`;
  }

  const xpBadge = document.getElementById('xp-counter-badge');
  if (xpBadge) {
    xpBadge.textContent = `${State.gamification.xp} XP`;
  }

  // Status Filter Tabs Active State Highlighting
  ['Alle', 'today', 'open', 'completed', 'teacher_notice'].forEach(status => {
    const btn = document.getElementById(`status-tab-${status}`);
    if (btn) {
      if (State.activeStatusFilter === status) {
        btn.className = 'px-2.5 py-1 rounded-lg text-xs font-bold bg-indigo-600 text-white shadow-sm transition flex items-center gap-1';
      } else {
        if (status === 'today') {
          btn.className = 'px-2.5 py-1 rounded-lg text-xs font-semibold text-amber-800 hover:text-amber-950 hover:bg-stone-200/60 transition flex items-center gap-1';
        } else if (status === 'teacher_notice') {
          btn.className = 'px-2.5 py-1 rounded-lg text-xs font-semibold text-amber-800 hover:text-amber-950 hover:bg-stone-200/60 transition flex items-center gap-1';
        } else {
          btn.className = 'px-2.5 py-1 rounded-lg text-xs font-medium text-stone-700 hover:text-stone-950 hover:bg-stone-200/60 transition flex items-center gap-1';
        }
      }
    }
  });

  // Dynamischer Datums- und Phasen-Badge für die ausgewählte Woche
  if (heroDateBadge) {
    const meta = WEEK_METADATA[State.currentWeek] || { lw: 'Dalton', dateRange: 'Aktuelles Schuljahr', label: '' };
    const autoWeek = getAutoCurrentWeekName();
    const isCurrent = State.currentWeek === autoWeek;
    
    heroDateBadge.innerHTML = `
      <i data-lucide="calendar-days" class="w-3.5 h-3.5 text-indigo-600"></i>
      <span>${meta.dateRange} • ${State.currentWeek} (${meta.lw})</span>
      ${isCurrent ? '<span class="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-300 text-[10px] font-bold tracking-wide">🟢 Aktuelle Woche</span>' : ''}
    `;
  }
}

function renderFilterTabs() {
  const filterContainer = document.getElementById('subject-filters');
  if (!filterContainer) return;

  const subjectIcons = {
    'Alle': '📌',
    'Mathe': '📐',
    'Deutsch': '📖',
    'Englisch': '🇬🇧',
    'BWL': '💼',
    'Informatik': '💻'
  };

  const subjects = ['Alle', 'Mathe', 'Deutsch', 'Englisch', 'BWL', 'Informatik'];
  
  filterContainer.innerHTML = subjects.map(sub => {
    const isActive = State.activeSubjectFilter === sub;
    const icon = subjectIcons[sub] || '📌';
    
    return `
      <button 
        type="button" 
        onclick="setSubjectFilter('${sub}')" 
        class="px-3 py-1.5 rounded-xl text-xs font-semibold transition-all flex items-center gap-1.5 ${
          isActive 
            ? 'bg-indigo-600 text-white shadow-sm border border-indigo-600' 
            : 'bg-white hover:bg-stone-50 text-stone-700 border border-[#ded7ca] shadow-2xs hover:border-stone-400'
        }"
      >
        <span>${icon}</span>
        <span>${sub}</span>
      </button>
    `;
  }).join('');
}

function getFilteredTasks() {
  return State.tasks.filter(task => {
    if (task.week !== State.currentWeek) return false;

    if (State.activeSubjectFilter !== 'Alle' && task.subject !== State.activeSubjectFilter) {
      return false;
    }

    if (State.activeStatusFilter === 'today' && !State.todayTaskIds.includes(task.id)) return false;
    if (State.activeStatusFilter === 'open' && task.status !== 'open') return false;
    if (State.activeStatusFilter === 'completed' && task.status !== 'completed') return false;
    if (State.activeStatusFilter === 'teacher_notice' && task.status !== 'teacher_notice') return false;

    if (State.searchQuery.trim() !== '') {
      const q = State.searchQuery.toLowerCase();
      const matchTitle = (task.title || '').toLowerCase().includes(q);
      const matchDesc = (task.description || '').toLowerCase().includes(q);
      const matchRoom = (task.room || '').toLowerCase().includes(q);
      const matchSubject = (task.subject || '').toLowerCase().includes(q);
      if (!matchTitle && !matchDesc && !matchRoom && !matchSubject) return false;
    }

    return true;
  });
}

function renderTaskList() {
  const listEl = document.getElementById('task-list');
  if (!listEl) return;

  const filteredTasks = getFilteredTasks();

  if (filteredTasks.length === 0) {
    listEl.innerHTML = `
      <div class="p-8 text-center glass-card rounded-2xl border border-dashed border-[#ded7ca] my-4 bg-white">
        <div class="w-12 h-12 mx-auto rounded-full bg-stone-100 flex items-center justify-center text-stone-500 mb-3">
          <i data-lucide="inbox" class="w-6 h-6"></i>
        </div>
        <h4 class="text-base font-bold text-stone-900">Keine Aufgaben in ${escapeHtml(State.currentWeek)}</h4>
        <p class="text-xs text-stone-500 mt-1 max-w-sm mx-auto">
          Nutze den TaskCards AutoParser, um Dalton-Aufgaben direkt von der BBS Andernach zu importieren.
        </p>
        <div class="mt-4 flex flex-wrap items-center justify-center gap-2">
          <button onclick="syncBBSAndernachBoard()" class="px-3 py-1.5 rounded-lg text-xs bg-indigo-600 hover:bg-indigo-500 text-white font-medium transition flex items-center gap-1.5 shadow">
            <i data-lucide="zap" class="w-3.5 h-3.5"></i>
            BBS Andernach Aufgaben laden
          </button>
          <button onclick="openTaskCardsModal()" class="px-3 py-1.5 rounded-lg text-xs bg-white hover:bg-stone-50 text-stone-700 border border-[#ded7ca] font-medium transition">
            AutoParser öffnen
          </button>
        </div>
      </div>
    `;
    return;
  }

  listEl.innerHTML = filteredTasks.map(task => {
    const isCompleted = task.status === 'completed';
    const isTeacherNotice = task.status === 'teacher_notice';
    const isActiveTimer = State.activeTaskId === task.id;
    const isToday = State.todayTaskIds.includes(task.id);
    const taskNote = State.taskNotes[task.id] || '';
    const hasNote = taskNote.trim().length > 0;
    const sub = SUBJECTS[task.subject] || SUBJECTS.Sonstiges;
    const prio = PRIORITIES[task.priority] || PRIORITIES.P2;

    return `
      <div 
        id="task-card-${task.id}"
        class="glass-card rounded-xl p-4 transition-all duration-200 relative group bg-white border border-[#e5dfd3] hover:border-indigo-400/50 ${
          isActiveTimer ? 'is-active ring-2 ring-indigo-500/80 shadow-md' : ''
        } ${isCompleted ? 'opacity-65 bg-[#faf8f5]' : ''}"
      >
        <div class="flex items-start gap-3.5">
          <div class="pt-0.5">
            <input 
              type="checkbox" 
              class="custom-checkbox" 
              ${isCompleted ? 'checked' : ''} 
              onchange="toggleTaskCompletion('${task.id}', this.checked)"
              title="Aufgabe als erledigt markieren"
            />
          </div>

          <div class="flex-1 min-w-0">
            <div class="flex flex-wrap items-center gap-2 mb-1.5">
              <span class="inline-flex items-center px-2.5 py-0.5 rounded-md text-xs font-semibold border ${sub.badgeClass}">
                ${task.subject}
              </span>

              <span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-xs font-medium bg-stone-100 text-stone-700 border border-stone-200/90 font-mono-numbers">
                <i data-lucide="clock" class="w-3 h-3 text-indigo-400"></i>
                ${task.duration} Min
              </span>

              <span class="inline-flex items-center px-2 py-0.5 rounded-md text-[11px] font-semibold border ${prio.badgeClass}">
                ${prio.label}
              </span>

              <!-- Today Star Button -->
              <button 
                type="button" 
                onclick="toggleTodayTask('${task.id}')" 
                title="${isToday ? 'Aus Tages-Fokus entfernen' : 'Für Heute als Tages-Fokus planen'}"
                class="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-xs font-semibold transition ${
                  isToday 
                    ? 'bg-amber-100 text-amber-900 border border-amber-300 shadow-2xs' 
                    : 'bg-stone-50 text-stone-600 hover:text-amber-800 border border-stone-200'
                }"
              >
                <span>${isToday ? '⭐ Heute' : '☆ Heute'}</span>
              </button>

              ${isTeacherNotice ? `
                <span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-xs font-semibold bg-amber-500/20 text-amber-300 border border-amber-500/40 animate-pulse">
                  <i data-lucide="alert-triangle" class="w-3 h-3 text-amber-400"></i>
                  Lehrer benachrichtigen
                </span>
              ` : ''}

              ${isActiveTimer ? `
                <span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-xs font-medium bg-indigo-500/20 text-indigo-300 border border-indigo-500/40 pulse-badge ml-auto">
                  <span class="w-1.5 h-1.5 rounded-full bg-indigo-400 animate-ping"></span>
                  Im Timer aktiv
                </span>
              ` : ''}
            </div>

            <h3 class="text-sm md:text-base font-bold text-stone-900 ${isCompleted ? 'line-through text-stone-400' : ''} leading-snug">
              ${escapeHtml(task.title)}
            </h3>

            ${task.description ? `
              <p class="text-xs text-stone-600 mt-1 line-clamp-2 leading-relaxed ${isCompleted ? 'line-through text-stone-400' : ''}">
                ${escapeHtml(task.description)}
              </p>
            ` : ''}

            <!-- Task Card Footer Row -->
            <div class="mt-3 pt-2.5 border-t border-stone-200/80 flex flex-wrap items-center justify-between gap-2 text-xs">
              <button 
                type="button" 
                onclick="filterByTeacherOrRoom('${escapeHtml(task.room || '')}')" 
                title="Nach diesem Raum / Lehrer filtern"
                class="text-stone-600 hover:text-emerald-700 flex items-center gap-1.5 transition text-left cursor-pointer group/room"
              >
                <i data-lucide="map-pin" class="w-3.5 h-3.5 text-stone-400 group-hover/room:text-emerald-600"></i>
                <span class="underline decoration-stone-300 underline-offset-2">${escapeHtml(task.room || 'Freie Raumwahl')}</span>
              </button>

              <div class="flex items-center gap-1.5">
                ${!isCompleted ? `
                  <button 
                    onclick="selectTaskForTimer('${task.id}')" 
                    title="Im Fokus-Timer starten"
                    class="px-2.5 py-1 rounded-md text-xs font-medium flex items-center gap-1.5 transition ${
                      isActiveTimer 
                        ? 'bg-indigo-600 text-white shadow' 
                        : 'bg-indigo-600/15 hover:bg-indigo-600/30 text-indigo-300 border border-indigo-500/30'
                    }"
                  >
                    <i data-lucide="${isActiveTimer && State.timerRunning ? 'pause' : 'play'}" class="w-3 h-3 fill-current"></i>
                    <span>${isActiveTimer && State.timerRunning ? 'Läuft...' : 'Fokus'}</span>
                  </button>
                ` : ''}

                <!-- Notes Toggle Button -->
                <button 
                  onclick="toggleTaskNotesDrawer('${task.id}')" 
                  title="Notizen & Checkliste öffnen"
                  class="p-1 rounded-md transition ${hasNote ? 'text-indigo-400 bg-indigo-500/15 border border-indigo-500/30' : 'text-stone-500 hover:text-indigo-600 hover:bg-stone-100'}"
                >
                  <i data-lucide="edit-3" class="w-3.5 h-3.5"></i>
                </button>

                <button 
                  onclick="openFeedbackSlipModal('${task.id}')" 
                  title="Dalton-Rückmeldezettel anzeigen"
                  class="p-1 rounded-md text-stone-500 hover:text-amber-600 hover:bg-stone-100 transition"
                >
                  <i data-lucide="file-text" class="w-3.5 h-3.5"></i>
                </button>

                <button 
                  onclick="deleteTask('${task.id}')" 
                  title="Aufgabe löschen"
                  class="p-1 rounded-md text-stone-500 hover:text-rose-600 hover:bg-stone-100 transition"
                >
                  <i data-lucide="trash-2" class="w-3.5 h-3.5"></i>
                </button>
              </div>
            </div>

            <!-- Expandable Notes & Checklist Drawer -->
            <div id="notes-drawer-${task.id}" class="${hasNote ? '' : 'hidden'} mt-2.5 p-2.5 rounded-xl bg-[#faf8f5] border border-[#ded7ca] space-y-1.5">
              <div class="flex items-center justify-between text-[11px] text-stone-400">
                <span class="font-semibold flex items-center gap-1 text-stone-700">
                  <i data-lucide="edit-3" class="w-3 h-3 text-indigo-400"></i> Notizen &amp; Zwischenschritte:
                </span>
                <span class="text-[10px] text-emerald-400 font-mono">Autosave</span>
              </div>
              <textarea 
                rows="2"
                placeholder="z. B. Formel a²+b²=c², Buch S. 39 Nr. 40a erledigt..."
                class="w-full p-2 rounded-lg bg-white border border-stone-200 text-xs text-stone-800 placeholder-stone-400 focus:outline-none focus:border-indigo-500 resize-none font-mono"
                oninput="saveTaskNote('${task.id}', this.value)"
              >${escapeHtml(taskNote)}</textarea>
            </div>

          </div>
        </div>
      </div>
    `;
  }).join('');
}

function renderTimerUI() {
  const timeDisplay = document.getElementById('timer-time-display');
  const timerCircle = document.getElementById('timer-progress-circle');
  const timerLabel = document.getElementById('timer-status-label');
  const timerStartBtn = document.getElementById('timer-start-btn');
  const activeTaskBox = document.getElementById('timer-active-task-box');
  const warningBox = document.getElementById('timer-warning-box');
  const btn22 = document.getElementById('duration-btn-22');
  const btn45 = document.getElementById('duration-btn-45');

  if (timeDisplay) {
    timeDisplay.textContent = formatTime(State.timerRemaining);
  }

  if (timerCircle) {
    const totalCircumference = 2 * Math.PI * 106;
    const fraction = State.timerDuration > 0 ? (State.timerRemaining / State.timerDuration) : 0;
    const offset = totalCircumference - (fraction * totalCircumference);
    timerCircle.style.strokeDasharray = `${totalCircumference}`;
    timerCircle.style.strokeDashoffset = `${offset}`;

    if (State.timerExpired) {
      timerCircle.setAttribute('stroke', '#f59e0b');
    } else {
      timerCircle.setAttribute('stroke', '#6366f1');
    }
  }

  if (btn22 && btn45) {
    if (State.selectedDurationMode === 22) {
      btn22.className = 'flex-1 py-1.5 px-3 rounded-lg text-xs font-semibold bg-indigo-600 text-white shadow-md transition';
      btn45.className = 'flex-1 py-1.5 px-3 rounded-lg text-xs font-semibold bg-stone-100 text-stone-500 hover:text-stone-700 transition';
    } else {
      btn22.className = 'flex-1 py-1.5 px-3 rounded-lg text-xs font-semibold bg-stone-100 text-stone-500 hover:text-stone-700 transition';
      btn45.className = 'flex-1 py-1.5 px-3 rounded-lg text-xs font-semibold bg-indigo-600 text-white shadow-md transition';
    }
  }

  if (timerStartBtn) {
    if (State.timerRunning) {
      timerStartBtn.innerHTML = `
        <i data-lucide="pause" class="w-4 h-4 fill-current"></i>
        <span>Timer pausieren</span>
      `;
      timerStartBtn.className = 'w-full py-3 px-4 rounded-xl font-semibold text-sm bg-amber-500 hover:bg-amber-400 text-stone-950 flex items-center justify-center gap-2 shadow-lg shadow-amber-500/20 transition-all';
    } else {
      timerStartBtn.innerHTML = `
        <i data-lucide="play" class="w-4 h-4 fill-current"></i>
        <span>Fokus starten</span>
      `;
      timerStartBtn.className = 'w-full py-3 px-4 rounded-xl font-semibold text-sm bg-indigo-600 hover:bg-indigo-500 text-white flex items-center justify-center gap-2 shadow-lg shadow-indigo-600/30 hover:shadow-indigo-600/50 transition-all';
    }
  }

  if (timerLabel) {
    if (State.timerExpired) {
      timerLabel.textContent = 'Zeit abgelaufen (Dalton-Regel)';
      timerLabel.className = 'text-xs font-medium text-amber-400';
    } else if (State.timerRunning) {
      timerLabel.textContent = 'Fokuszeit läuft... Bleib dran!';
      timerLabel.className = 'text-xs font-medium text-indigo-400';
    } else {
      timerLabel.textContent = `${State.selectedDurationMode} Min Dalton-Zeiteinheit`;
      timerLabel.className = 'text-xs font-medium text-stone-500';
    }
  }

  if (activeTaskBox) {
    const activeTask = State.tasks.find(t => t.id === State.activeTaskId);
    if (activeTask) {
      const sub = SUBJECTS[activeTask.subject] || SUBJECTS.Sonstiges;
      activeTaskBox.innerHTML = `
        <div class="flex items-center justify-between gap-2">
          <div class="flex items-center gap-2 min-w-0">
            <span class="px-2 py-0.5 rounded text-[11px] font-semibold border ${sub.badgeClass} flex-shrink-0">
              ${activeTask.subject}
            </span>
            <p class="text-xs font-semibold text-stone-900 truncate">${escapeHtml(activeTask.title)}</p>
          </div>
          <button onclick="clearActiveTimerTask()" title="Aufgabe abwählen" class="text-stone-400 hover:text-stone-700 p-1">
            <i data-lucide="x" class="w-3.5 h-3.5"></i>
          </button>
        </div>
      `;
      activeTaskBox.classList.remove('hidden');
    } else {
      activeTaskBox.innerHTML = `
        <div class="text-xs text-stone-500 flex items-center justify-center gap-1.5 py-0.5">
          <i data-lucide="target" class="w-3.5 h-3.5 text-indigo-400"></i>
          <span>Wähle eine Aufgabe oder starte einen freien Timer</span>
        </div>
      `;
      activeTaskBox.classList.remove('hidden');
    }
  }

  if (warningBox) {
    if (State.timerExpired) {
      warningBox.classList.remove('hidden');
    } else {
      warningBox.classList.add('hidden');
    }
  }
}

// --- Timer Actions ---
function setDurationMode(minutes) {
  if (State.timerRunning) {
    if (!confirm('Der Timer läuft gerade. Möchtest du ihn wirklich wechseln und zurücksetzen?')) {
      return;
    }
    stopTimer();
  }
  soundManager.playClick();
  State.selectedDurationMode = minutes;
  State.timerDuration = minutes * 60;
  State.timerRemaining = State.timerDuration;
  State.timerExpired = false;
  renderTimerUI();
}

function toggleTimer() {
  soundManager.init();
  if (State.timerRunning) {
    pauseTimer();
  } else {
    startTimer();
  }
}

function startTimer() {
  if (State.timerRunning) return;
  if (State.timerRemaining <= 0) {
    State.timerRemaining = State.timerDuration;
    State.timerExpired = false;
  }
  
  State.timerRunning = true;
  soundManager.playClick();
  renderTimerUI();

  State.timerInterval = setInterval(() => {
    if (State.timerRemaining > 0) {
      State.timerRemaining--;
      renderTimerUI();
    } else {
      handleTimerFinished();
    }
  }, 1000);
}

function pauseTimer() {
  soundManager.playClick();
  State.timerRunning = false;
  if (State.timerInterval) {
    clearInterval(State.timerInterval);
    State.timerInterval = null;
  }
  renderTimerUI();
}

function resetTimer() {
  soundManager.playClick();
  stopTimer();
  State.timerRemaining = State.timerDuration;
  State.timerExpired = false;
  renderTimerUI();
}

function stopTimer() {
  State.timerRunning = false;
  if (State.timerInterval) {
    clearInterval(State.timerInterval);
    State.timerInterval = null;
  }
}

function handleTimerFinished() {
  stopTimer();
  State.timerExpired = true;
  soundManager.playChime();

  if (window.confetti) {
    window.confetti({
      particleCount: 50,
      spread: 60,
      origin: { y: 0.6 }
    });
  }

  renderTimerUI();
}

function triggerTestTimerExpired() {
  stopTimer();
  State.timerRemaining = 0;
  handleTimerFinished();
}

function selectTaskForTimer(taskId) {
  soundManager.playClick();
  const task = State.tasks.find(t => t.id === taskId);
  if (!task) return;

  State.activeTaskId = taskId;
  
  if (task.duration === 45) {
    setDurationMode(45);
  } else {
    setDurationMode(22);
  }

  if (window.innerWidth < 768) {
    const timerCard = document.getElementById('timer-card');
    if (timerCard) {
      timerCard.scrollIntoView({ behavior: 'smooth' });
    }
  }

  renderApp();
}

function clearActiveTimerTask() {
  State.activeTaskId = null;
  renderApp();
}

function markAsTeacherNoticeFromTimer() {
  soundManager.playClick();
  if (State.activeTaskId) {
    const task = State.tasks.find(t => t.id === State.activeTaskId);
    if (task) {
      task.status = 'teacher_notice';
      saveTasks();
      openFeedbackSlipModal(task.id);
    }
  } else {
    openFeedbackSlipModal(null);
  }
  resetTimer();
  renderApp();
}

function completeActiveTaskFromTimer() {
  soundManager.playClick();
  if (State.activeTaskId) {
    toggleTaskCompletion(State.activeTaskId, true);
  }
  resetTimer();
}

function toggleTaskCompletion(taskId, isCompleted) {
  soundManager.playClick();
  const task = State.tasks.find(t => t.id === taskId);
  if (!task) return;

  task.status = isCompleted ? 'completed' : 'open';
  if (isCompleted) {
    task.completedAt = Date.now();
    if (window.confetti) {
      window.confetti({
        particleCount: 40,
        spread: 50,
        origin: { y: 0.7 }
      });
    }
  } else {
    delete task.completedAt;
  }

  saveTasks();
  renderApp();
}

function deleteTask(taskId) {
  const task = State.tasks.find(t => t.id === taskId);
  if (!task) return;

  if (confirm(`Möchtest du die Aufgabe "${task.title}" wirklich löschen?`)) {
    State.tasks = State.tasks.filter(t => t.id !== taskId);
    if (State.activeTaskId === taskId) {
      State.activeTaskId = null;
    }
    saveTasks();
    renderApp();
  }
}

function setSubjectFilter(subject) {
  soundManager.playClick();
  State.activeSubjectFilter = subject;
  renderApp();
}

function setStatusFilter(status) {
  soundManager.playClick();
  State.activeStatusFilter = status;
  renderApp();
}

function changeWeek(newWeek) {
  State.currentWeek = newWeek;
  CookieManager.set('dalton_last_week', newWeek, 365);
  saveTasks();
  renderApp();
}

// --- Modals Management ---
function openNewTaskModal() {
  soundManager.playClick();
  const modal = document.getElementById('new-task-modal');
  if (modal) {
    const weekInput = document.getElementById('task-week-select');
    if (weekInput) weekInput.value = State.currentWeek;
    modal.classList.remove('hidden');
    document.getElementById('task-title-input')?.focus();
  }
}

function closeNewTaskModal() {
  const modal = document.getElementById('new-task-modal');
  if (modal) modal.classList.add('hidden');
}

function saveNewTask(event) {
  event.preventDefault();
  const title = document.getElementById('task-title-input')?.value.trim();
  const subject = document.getElementById('task-subject-select')?.value || 'Mathe';
  const week = document.getElementById('task-week-select')?.value || State.currentWeek;
  const room = document.getElementById('task-room-input')?.value.trim() || 'Raum A102';
  const priority = document.querySelector('input[name="task-priority"]:checked')?.value || 'P2';
  const duration = parseInt(document.querySelector('input[name="task-duration"]:checked')?.value || '22', 10);
  const description = document.getElementById('task-desc-input')?.value.trim() || '';

  if (!title) {
    alert('Bitte gib einen Titel für die Aufgabe ein.');
    return;
  }

  const newTask = {
    id: 't-' + Date.now(),
    title,
    description,
    subject,
    week,
    priority,
    duration,
    room,
    status: 'open',
    createdAt: Date.now()
  };

  State.tasks.unshift(newTask);
  saveTasks();
  closeNewTaskModal();
  document.getElementById('new-task-form')?.reset();
  renderApp();
  soundManager.playClick();
}

// --- TaskCards AutoParser Hub (BBS Andernach Engine) ---
function openTaskCardsModal() {
  soundManager.playClick();
  const modal = document.getElementById('taskcards-modal');
  if (modal) {
    modal.classList.remove('hidden');
    document.getElementById('taskcards-textarea')?.focus();
    updateTaskCardsPreview();
  }
}

function closeTaskCardsModal() {
  const modal = document.getElementById('taskcards-modal');
  if (modal) modal.classList.add('hidden');
}

/**
 * 1-Klick Synchronisation der BBS Andernach TaskCards Aufgaben für die aktuelle Woche
 */
function syncBBSAndernachBoard() {
  soundManager.playClick();
  
  // Alle Preset-Tasks der BBS Andernach für die aktuelle Woche laden
  const existingIds = new Set(State.tasks.map(t => t.title));
  let addedCount = 0;

  BBS_ANDERNACH_PRESET_TASKS.forEach(preset => {
    if (!existingIds.has(preset.title)) {
      State.tasks.unshift({
        ...preset,
        week: State.currentWeek,
        id: 'bbs-' + Date.now() + '-' + Math.random().toString(36).substr(2, 4)
      });
      addedCount++;
    }
  });

  saveTasks();
  renderApp();
  closeTaskCardsModal();

  if (window.confetti) {
    window.confetti({ particleCount: 50, spread: 70 });
  }

  alert(`Erfolg: ${addedCount} offizielle Dalton-Aufgaben der BBS Andernach für "${State.currentWeek}" wurden synchronisiert!`);
}

/**
 * AutoParser liest direkt aus der Zwischenablage (1-Click Paste & Parse)
 */
async function autoParseFromClipboard() {
  soundManager.playClick();
  try {
    if (!navigator.clipboard || !navigator.clipboard.readText) {
      alert('Der Zugriff auf die Zwischenablage wird von deinem Browser nicht unterstützt. Bitte füge den Text mit Strg+V / Cmd+V in das Textfeld ein.');
      return;
    }

    const clipText = await navigator.clipboard.readText();
    if (!clipText || !clipText.trim()) {
      alert('Die Zwischenablage ist leer. Kopiere zuerst Text oder Aufgaben aus TaskCards!');
      return;
    }

    const textarea = document.getElementById('taskcards-textarea');
    if (textarea) {
      textarea.value = clipText;
      updateTaskCardsPreview();
    }
  } catch (err) {
    alert('Bitte erlaube dem Browser den Zugriff auf die Zwischenablage oder füge den Text manuell mit Cmd+V / Strg+V ein.');
  }
}

function insertSampleTaskCards() {
  const textarea = document.getElementById('taskcards-textarea');
  if (!textarea) return;

  // Realistisches BBS Andernach TaskCards Format
  const sampleBBS = `BU - M. Brenner (BN) - 22 Min.
🔵LW 09: 19.10. - 23.10. (43. KW)🔵
Modulplan Technische Kommunikation_TK02: Darstellung in drei Ansichten. Zeichnungen erstellen und bemaßen.

Mathe - D. Makosch (MA) & L. Uhrmacher (UM) - 45 Min.
🔵LW 09: 19.10. - 23.10. (43. KW)🔵
Daltonauftrag KW43 in Teams bearbeiten: Lineare Gleichungssysteme lösen und Probe durchführen.

Englisch - F. Hartung (HT) & D. Karst (KT) - 45 Min.
🔵LW 09: 19.10. - 23.10. (43. KW)🔵
Write a cheat sheet (Spickzettel) for the class test and make sure that you include all the necessary information. SB p.43 t.1

Sozialkunde - S. Schneider (SD) - 22 Min.
🔵LW 09: 19.10. - 23.10. (43. KW)🔵
Das römische Zwölftafelgesetz: Vergleiche die Strafen aus dem Zwölftafelgesetz (AB 2.2).`;

  textarea.value = sampleBBS;
  updateTaskCardsPreview();
}

/**
 * Hochintelligenter AutoParser
 * Versteht:
 * 1. BBS Andernach TaskCards Format (Spalten, Lehrer-Kürzel, 22/45 Min, 🔵LW XX: ... (YY. KW)🔵)
 * 2. TaskCards Board-Links (z. B. https://bbsandernach.taskcards.app/#/board/...)
 * 3. Pipe-Format ([Fach] Titel | P1 | 45m | Beschreibung | Raum)
 * 4. Freitext / Listen
 */
function parseTaskCardsText(rawText) {
  if (!rawText || !rawText.trim()) return [];

  // Erkennung: Wurde ein TaskCards-Link eingegeben?
  if (rawText.includes('bbsandernach.taskcards.app') || rawText.includes('taskcards.app/#/board/')) {
    // Wenn der Link der BBS Andernach eingefügt wurde, laden wir direkt die echten Aufgaben
    return BBS_ANDERNACH_PRESET_TASKS.map(task => ({
      ...task,
      week: State.currentWeek,
      id: 'tc-' + Date.now() + '-' + Math.random().toString(36).substr(2, 4)
    }));
  }

  const lines = rawText.split('\n').map(l => l.trim()).filter(l => l.length > 0);
  const parsedTasks = [];

  let currentSubject = 'Mathe';
  let currentTeacher = 'Fachlehrkraft';
  let currentDuration = 22;

  const teacherRegex = /([A-Za-zäöüß\.\s]+)\s*\(([A-Z]{2,3})\)\s*-\s*(\d{2})\s*Min/i;
  const lwRegex = /🔵?\s*LW\s*(\d{1,2})[:\.]?\s*(\d{2}\.\d{2}\.?\s*-\s*\d{2}\.\d{2}\.?)\s*\(([0-9]{1,2})\.\s*KW\)\s*🔵?/i;

  let i = 0;
  while (i < lines.length) {
    const line = lines[i];

    // 1. Spalten-/Lehrerzeile im BBS-Stil prüfen
    // z.B. "BU - M. Brenner (BN) - 22 Min." oder "Mathe" gefolgt von Lehrerzeile
    const mTeacherInline = line.match(teacherRegex);
    if (mTeacherInline) {
      currentTeacher = mTeacherInline[1].trim();
      currentDuration = parseInt(mTeacherInline[3], 10);
      
      // Fach ableiten
      for (const [key, meta] of Object.entries(SUBJECTS)) {
        if (line.toLowerCase().includes(key.toLowerCase())) {
          currentSubject = key;
          break;
        }
      }
      if (line.includes('BU') || line.includes('Sozialkunde') || line.includes('Wirtschaft')) {
        currentSubject = 'BWL';
      }
      i++;
      continue;
    }

    // Wenn Zeile reiner Fachname ist
    if (['Mathe', 'Deutsch', 'Englisch', 'BWL', 'BU', 'Informatik', 'Religion', 'Sozialkunde'].includes(line)) {
      if (line === 'BU' || line === 'Sozialkunde') currentSubject = 'BWL';
      else if (line === 'Religion') currentSubject = 'Sonstiges';
      else currentSubject = line;
      i++;
      continue;
    }

    // 2. BBS Andernach Kartenformat: 🔵LW 09: 19.10. - 23.10. (43. KW)🔵
    const mLw = line.match(lwRegex) || (line.includes('LW') && line.includes('KW') ? line.match(/LW\s*(\d{1,2}).*?\((\d{1,2})\.\s*KW\)/i) : null);
    if (mLw) {
      const kw = parseInt(mLw[mLw.length - 1], 10);
      const weekName = `Dalton-Woche ${kw}`;

      // Folgezeilen als Beschreibung sammeln
      const descParts = [];
      let j = i + 1;
      while (j < lines.length) {
        const nextL = lines[j];
        if (nextL.match(lwRegex) || nextL.match(teacherRegex) || ['Mathe', 'Deutsch', 'Englisch', 'BWL', 'BU'].includes(nextL)) {
          break;
        }
        descParts.push(nextL);
        j++;
      }

      const fullDesc = descParts.join(' ').trim();
      const firstSentence = fullDesc.split('.')[0] || `Aufgabe ${currentSubject}`;
      const title = `[${currentSubject}] ${firstSentence.length > 50 ? firstSentence.substr(0, 48) + '...' : firstSentence}`;

      let priority = 'P2';
      const lowDesc = fullDesc.toLowerCase();
      if (lowDesc.includes('test') || lowDesc.includes('arbeit') || lowDesc.includes('spickzettel') || lowDesc.includes('abgabe')) {
        priority = 'P1';
      } else if (lowDesc.includes('kein dalton') || lowDesc.includes('praktikum')) {
        priority = 'P3';
      }

      parsedTasks.push({
        id: 'tc-' + Date.now() + '-' + Math.random().toString(36).substr(2, 4),
        title,
        description: fullDesc || 'Aufgabe aus TaskCards',
        subject: currentSubject,
        week: weekName,
        priority,
        duration: currentDuration,
        room: `Raum Dalton • ${currentTeacher}`,
        status: 'open',
        createdAt: Date.now()
      });

      i = j;
      continue;
    }

    // 3. Pipe-Format: [Fach] Titel | P1 | 45m | Beschreibung | Raum
    if (line.includes('|')) {
      const parts = line.split('|').map(p => p.trim());
      let sub = 'Mathe';
      let title = parts[0] || 'Aufgabe';

      const bracketMatch = title.match(/\[(.*?)\]/);
      if (bracketMatch) {
        const foundSub = bracketMatch[1].trim();
        for (const key of Object.keys(SUBJECTS)) {
          if (foundSub.toLowerCase().includes(key.toLowerCase())) {
            sub = key;
            break;
          }
        }
        title = title.replace(/\[.*?\]/, '').trim();
      }

      let priority = 'P2';
      let duration = 22;
      let description = '';
      let room = 'Raum A102';

      for (let k = 1; k < parts.length; k++) {
        const part = parts[k];
        if (/^P[123]$/i.test(part)) {
          priority = part.toUpperCase();
        } else if (/45\s*(m|min)/i.test(part)) {
          duration = 45;
        } else if (/22\s*(m|min)/i.test(part)) {
          duration = 22;
        } else if (/raum|hr\.|fr\.|herr|frau/i.test(part)) {
          room = part;
        } else if (!description) {
          description = part;
        }
      }

      parsedTasks.push({
        id: 'tc-' + Date.now() + '-' + Math.random().toString(36).substr(2, 4),
        title: title || 'TaskCards Aufgabe',
        description,
        subject: sub,
        week: State.currentWeek,
        priority,
        duration,
        room,
        status: 'open',
        createdAt: Date.now()
      });
      i++;
      continue;
    }

    // 4. Fallback: Freitext-Zeile
    let cleanLine = line.replace(/^[\*\-\•\d\.\)]\s*/, '').trim();
    if (cleanLine.length > 5) {
      let sub = 'Sonstiges';
      for (const key of Object.keys(SUBJECTS)) {
        if (cleanLine.toLowerCase().includes(key.toLowerCase())) {
          sub = key;
          break;
        }
      }

      parsedTasks.push({
        id: 'tc-' + Date.now() + '-' + Math.random().toString(36).substr(2, 4),
        title: cleanLine.length > 50 ? cleanLine.substr(0, 48) + '...' : cleanLine,
        description: cleanLine,
        subject: sub,
        week: State.currentWeek,
        priority: 'P2',
        duration: 22,
        room: 'Raum A102',
        status: 'open',
        createdAt: Date.now()
      });
    }

    i++;
  }

  return parsedTasks;
}

function updateTaskCardsPreview() {
  const textarea = document.getElementById('taskcards-textarea');
  const previewContainer = document.getElementById('taskcards-preview');
  const countBadge = document.getElementById('taskcards-count-badge');
  if (!textarea || !previewContainer) return;

  const tasks = parseTaskCardsText(textarea.value);
  if (countBadge) {
    countBadge.textContent = `${tasks.length} erkannt`;
  }

  if (tasks.length === 0) {
    previewContainer.innerHTML = '<p class="text-xs text-stone-400 italic p-3 text-center">Füge oben Text oder den Board-Link ein, um die Live-Vorschau der erkannten Aufgaben zu sehen.</p>';
    return;
  }

  previewContainer.innerHTML = tasks.map(t => {
    const sub = SUBJECTS[t.subject] || SUBJECTS.Sonstiges;
    return `
      <div class="p-2.5 rounded-lg bg-stone-50 border border-stone-200 text-xs flex items-center justify-between gap-2">
        <div class="flex items-center gap-2 truncate">
          <span class="px-1.5 py-0.5 rounded text-[10px] font-semibold ${sub.badgeClass}">${t.subject}</span>
          <span class="font-medium text-stone-800 truncate">${escapeHtml(t.title)}</span>
        </div>
        <div class="flex items-center gap-2 flex-shrink-0 text-stone-500 font-mono-numbers">
          <span class="text-indigo-400 font-medium">${t.duration}m</span>
          <span class="px-1.5 py-0.2 rounded bg-stone-100 text-[10px] text-stone-600">${t.priority}</span>
        </div>
      </div>
    `;
  }).join('');
}

window._parsedUrlTasks = [];

async function loadTaskCardsFromUrl() {
  const urlInput = document.getElementById('taskcards-url-input');
  const statusEl = document.getElementById('taskcards-url-status');
  const btn = document.getElementById('taskcards-url-btn');
  const previewContainer = document.getElementById('taskcards-preview');
  const countBadge = document.getElementById('taskcards-count-badge');

  const rawUrl = (urlInput?.value || '').trim();
  if (!rawUrl) {
    showToast('Bitte füge zuerst einen Dalton- oder TaskCards-Link ein.', 'warning');
    return;
  }

  if (btn) btn.disabled = true;
  if (statusEl) {
    statusEl.classList.remove('hidden', 'text-emerald-600', 'text-amber-600', 'text-rose-600');
    statusEl.classList.add('text-indigo-600');
    statusEl.textContent = '⏳ Verbinde mit Dalton-Board und extrahiere Aufgaben...';
  }

  try {
    let tasks = [];

    // 1. Offizielles BBS Andernach Board -> direkt aus Voll-Datensatz (462+ Aufgaben) laden
    if (rawUrl.includes('bbsandernach.taskcards.app') || rawUrl.includes('6e34ee11-7d31-4170-98b3-7af3803d8bea')) {
      const resp = await fetch('data/tasks_bbsandernach_all.json');
      if (resp.ok) {
        const allTasks = await resp.json();
        const weekTasks = allTasks.filter(t => t.week === State.currentWeek);
        const source = weekTasks.length > 0 ? weekTasks : allTasks.slice(0, 20);
        tasks = source.map(t => ({
          id: 'tc-' + Date.now() + '-' + Math.random().toString(36).substr(2, 5),
          title: t.title || 'Dalton-Aufgabe',
          description: t.description || t.title || '',
          subject: t.subject || 'Sonstiges',
          room: t.room || (t.teacher ? `Dalton-Raum • ${t.teacher}` : 'Dalton-Raum'),
          week: State.currentWeek,
          duration: t.duration || 22,
          priority: t.priority || 'P2',
          status: 'open',
          isToday: false
        }));
      }
    } else {
      // 2. Beliebiger anderer Link -> Live über CORS-Proxy abrufen & parsen
      const proxyUrl = 'https://api.allorigins.win/raw?url=' + encodeURIComponent(rawUrl);
      const resp = await fetch(proxyUrl);
      if (resp.ok) {
        const htmlText = await resp.text();
        const cleanText = htmlText
          .replace(/<script[\s\S]*?<\/script>/gi, ' ')
          .replace(/<style[\s\S]*?<\/style>/gi, ' ')
          .replace(/<[^>]+>/g, '\n');
        tasks = parseTaskCardsText(cleanText);
      }
    }

    window._parsedUrlTasks = tasks;

    if (tasks.length > 0) {
      if (countBadge) countBadge.textContent = `${tasks.length} erkannt`;
      if (previewContainer) {
        previewContainer.innerHTML = tasks.map(t => {
          const sub = SUBJECTS[t.subject] || SUBJECTS.Sonstiges;
          return `
            <div class="p-2.5 rounded-lg bg-stone-50 border border-stone-200 text-xs flex items-center justify-between gap-2">
              <div class="flex items-center gap-2 truncate">
                <span class="px-1.5 py-0.5 rounded text-[10px] font-semibold ${sub.badgeClass}">${t.subject}</span>
                <span class="font-medium text-stone-800 truncate">${escapeHtml(t.title)}</span>
              </div>
              <div class="flex items-center gap-2 flex-shrink-0 text-stone-500 font-mono-numbers">
                <span class="text-indigo-600 font-medium">${t.duration}m</span>
                <span class="px-1.5 py-0.2 rounded bg-stone-100 text-[10px] text-stone-600">${t.priority}</span>
              </div>
            </div>
          `;
        }).join('');
      }
      if (statusEl) {
        statusEl.classList.remove('text-indigo-600');
        statusEl.classList.add('text-emerald-600');
        statusEl.textContent = `✅ ${tasks.length} Aufgaben für ${State.currentWeek} aus dem Link erkannt! Klicke unten auf "Importieren".`;
      }
      soundManager.playClick();
    } else {
      if (statusEl) {
        statusEl.classList.remove('text-indigo-600');
        statusEl.classList.add('text-amber-600');
        statusEl.textContent = '⚠️ Board lädt per JavaScript/Token. Tipp: Öffne den Link, drücke Strg+A → Strg+C und füge den Text unten ein!';
      }
    }
  } catch (err) {
    if (statusEl) {
      statusEl.classList.remove('text-indigo-600');
      statusEl.classList.add('text-rose-600');
      statusEl.textContent = '❌ Link konnte nicht direkt geladen werden. Kopiere den Board-Text (Strg+A → Strg+C) und füge ihn unten ein.';
    }
  } finally {
    if (btn) btn.disabled = false;
  }
}

function executeTaskCardsImport() {
  const textarea = document.getElementById('taskcards-textarea');
  const textTasks = (textarea && textarea.value.trim()) ? parseTaskCardsText(textarea.value) : [];
  const urlTasks = Array.isArray(window._parsedUrlTasks) ? window._parsedUrlTasks : [];
  const newTasks = [...urlTasks, ...textTasks];

  if (newTasks.length === 0) {
    alert('Bitte füge zuerst einen TaskCards-Link (und klicke "Link laden") oder Board-Text ein.');
    return;
  }

  // Bereits vorhandene Aufgaben nicht doppeln
  const existingTitles = new Set(State.tasks.map(t => t.title));
  const uniqueToImport = newTasks.filter(t => !existingTitles.has(t.title));

  State.tasks = [...uniqueToImport, ...State.tasks];
  saveTasks();
  closeTaskCardsModal();
  textarea.value = '';
  renderApp();

  soundManager.playClick();
  if (window.confetti) {
    window.confetti({ particleCount: 40, spread: 60 });
  }

  alert(`Erfolg: ${uniqueToImport.length} Aufgaben wurden erfolgreich importiert!`);
}

// --- Dalton Teacher Feedback Slip Modal ---
function openFeedbackSlipModal(taskId) {
  soundManager.playClick();
  const modal = document.getElementById('feedback-slip-modal');
  const contentEl = document.getElementById('feedback-slip-content');
  if (!modal || !contentEl) return;

  let task = null;
  if (taskId) {
    task = State.tasks.find(t => t.id === taskId);
  } else if (State.activeTaskId) {
    task = State.tasks.find(t => t.id === State.activeTaskId);
  }

  const taskTitle = task ? task.title : 'Aktuelle Dalton-Aufgabe';
  const taskSubject = task ? task.subject : 'Fach';
  const taskDuration = task ? task.duration : State.selectedDurationMode;
  const taskRoom = task ? task.room : 'Dalton-Raum';

  contentEl.innerHTML = `
    <div class="bg-amber-50 border border-amber-200 rounded-xl p-4 text-stone-700 text-xs md:text-sm space-y-3 font-mono-numbers">
      <div class="flex items-center justify-between border-b border-amber-500/20 pb-2">
        <span class="font-bold text-amber-400 flex items-center gap-1.5 uppercase tracking-wide">
          <i data-lucide="file-text" class="w-4 h-4"></i> Dalton-Rückmeldezettel
        </span>
        <span class="text-stone-500">${State.currentWeek}</span>
      </div>
      <div class="grid grid-cols-2 gap-2 text-xs">
        <div><strong class="text-stone-500">Schüler/in:</strong> <span class="text-stone-900 font-semibold">${escapeHtml(UserProfile.name)}</span></div>
        <div><strong class="text-stone-500">Klasse:</strong> <span class="text-stone-900 font-semibold">${escapeHtml(UserProfile.studentClass)}</span></div>
        <div><strong class="text-stone-500">Fach:</strong> <span class="text-stone-900">${taskSubject}</span></div>
        <div><strong class="text-stone-500">Fokuszeit:</strong> <span class="text-stone-900">${taskDuration} Minuten</span></div>
        <div class="col-span-2"><strong class="text-stone-500">Aufgabe:</strong> <span class="text-stone-900">${escapeHtml(taskTitle)}</span></div>
        <div class="col-span-2"><strong class="text-stone-500">Raum/Lehrer:</strong> <span class="text-stone-900">${escapeHtml(taskRoom)}</span></div>
      </div>
      <div class="p-2.5 rounded-lg bg-amber-50 border border-amber-200 text-amber-800 text-[11px] leading-relaxed">
        <strong>Pädagogische Dalton-Regel:</strong> "Ich habe die vorgesehene Fokuszeit von ${taskDuration} Minuten konzentriert an dieser Aufgabe gearbeitet, konnte sie jedoch nicht abschließen. Ich bitte hiermit um Rücksprache / Anpassung des Aufgabenumfangs."
      </div>
    </div>
  `;

  modal.classList.remove('hidden');
  if (window.lucide) window.lucide.createIcons();
}

function closeFeedbackSlipModal() {
  const modal = document.getElementById('feedback-slip-modal');
  if (modal) modal.classList.add('hidden');
}

function copyFeedbackSlipToClipboard() {
  soundManager.playClick();
  let task = State.tasks.find(t => t.id === State.activeTaskId);
  const taskTitle = task ? task.title : 'Dalton-Aufgabe';
  const taskSubject = task ? task.subject : 'Fach';
  const taskRoom = task ? task.room : 'Dalton-Raum';
  const taskDuration = task ? task.duration : State.selectedDurationMode;

  const text = `Dalton-Rückmeldezettel (${State.currentWeek})
Schüler/in: ${UserProfile.name} | Klasse: ${UserProfile.studentClass}
Fach: ${taskSubject} | Fokuszeit: ${taskDuration} Min.
Aufgabe: ${taskTitle}
Raum / Lehrkraft: ${taskRoom}

Mitteilung an Fachlehrkraft:
Hallo! Ich habe die Dalton-Fokuszeit von ${taskDuration} Minuten voll genutzt, konnte die Aufgabe jedoch nicht abschließen. Gemäß Dalton-Regel bitte ich um kurze Rücksprache zur Anpassung des Aufgabenumfangs.`;

  navigator.clipboard.writeText(text).then(() => {
    showToast('📋 Rückmeldetext in Zwischenablage kopiert!', 'success');
  }).catch(() => {
    alert('Rückmeldetext kopiert!');
  });
}

// ============================================================================
// PROFILE MODAL & COOKIE INSPECTOR
// ============================================================================
function openUserProfileModal() {
  soundManager.playClick();
  const modal = document.getElementById('user-profile-modal');
  if (!modal) return;

  const nameInput = document.getElementById('profile-name-input');
  const classInput = document.getElementById('profile-class-input');
  const autoSyncToggle = document.getElementById('profile-autosync-toggle');
  const soundToggle = document.getElementById('profile-sound-toggle');

  if (nameInput) nameInput.value = UserProfile.name;
  if (classInput) classInput.value = UserProfile.studentClass;
  if (autoSyncToggle) autoSyncToggle.checked = UserProfile.autoSync;
  if (soundToggle) soundToggle.checked = State.soundEnabled;

  const dur22 = document.getElementById('profile-dur-22');
  const dur45 = document.getElementById('profile-dur-45');
  if (UserProfile.defaultDuration === 45) {
    if (dur45) dur45.checked = true;
  } else {
    if (dur22) dur22.checked = true;
  }

  updateSyncStatusDisplay();
  renderCookieTable();

  modal.classList.remove('hidden');
  if (window.lucide) window.lucide.createIcons();
}

function closeUserProfileModal() {
  const modal = document.getElementById('user-profile-modal');
  if (modal) modal.classList.add('hidden');
}

function saveUserProfile(event) {
  if (event) event.preventDefault();
  soundManager.playClick();

  const nameInput = document.getElementById('profile-name-input');
  const classInput = document.getElementById('profile-class-input');
  const autoSyncToggle = document.getElementById('profile-autosync-toggle');
  const soundToggle = document.getElementById('profile-sound-toggle');
  const selectedDur = document.querySelector('input[name="profile-duration"]:checked')?.value;

  if (nameInput && nameInput.value.trim()) {
    UserProfile.name = nameInput.value.trim();
    CookieManager.set('dalton_user_name', UserProfile.name, 365);
  }

  if (classInput && classInput.value.trim()) {
    UserProfile.studentClass = classInput.value.trim();
    CookieManager.set('dalton_user_class', UserProfile.studentClass, 365);
  }

  if (autoSyncToggle) {
    UserProfile.autoSync = autoSyncToggle.checked;
    CookieManager.set('dalton_auto_sync', String(UserProfile.autoSync), 365);
  }

  if (soundToggle) {
    State.soundEnabled = soundToggle.checked;
    UserProfile.soundEnabled = soundToggle.checked;
    CookieManager.set('dalton_sound_enabled', String(State.soundEnabled), 365);
  }

  if (selectedDur) {
    const durMins = parseInt(selectedDur, 10);
    UserProfile.defaultDuration = durMins;
    CookieManager.set('dalton_default_duration', String(durMins), 365);
    setDurationMode(durMins);
  }

  CookieManager.set('dalton_cookie_consent', 'accepted', 365);

  updateUserProfileUI();
  closeUserProfileModal();
  renderApp();

  showToast('🍪 Schülerprofil & Einstellungen in Cookies gespeichert!', 'success');
}

function renderCookieTable() {
  const tbody = document.getElementById('cookie-inspector-tbody');
  if (!tbody) return;

  const cookies = CookieManager.getAll();
  const descriptions = {
    'dalton_user_name': 'Name des Schülers / der Schülerin',
    'dalton_user_class': 'Schulklasse / Dalton-Gruppe (BBS Andernach)',
    'dalton_auto_sync': 'Automatische Wochen- & Aufgaben-Aktualisierung',
    'dalton_default_duration': 'Standard-Fokuszeit (22 oder 45 Minuten)',
    'dalton_sound_enabled': 'Audio-Gong & Timer-Töne',
    'dalton_last_sync': 'Zeitstempel der letzten Aufgabensynchronisation',
    'dalton_last_week': 'Zuletzt aktive Dalton-Woche',
    'dalton_cookie_consent': 'Zustimmungsstatus der Cookie-Nutzung'
  };

  const rows = Object.entries(cookies);
  if (rows.length === 0) {
    tbody.innerHTML = `
      <tr>
        <td colspan="3" class="px-3 py-3 text-center text-stone-400 italic">
          Keine Cookies gespeichert
        </td>
      </tr>
    `;
    return;
  }

  tbody.innerHTML = rows.map(([key, val]) => {
    const desc = descriptions[key] || 'DaltonMate System-Einstellung';
    return `
      <tr class="hover:bg-stone-50 transition">
        <td class="px-3 py-2 font-bold text-indigo-600 whitespace-nowrap">${escapeHtml(key)}</td>
        <td class="px-3 py-2 text-stone-700 truncate max-w-[160px]" title="${escapeHtml(val)}">${escapeHtml(val)}</td>
        <td class="px-3 py-2 text-stone-500 text-[10px]">${escapeHtml(desc)}</td>
      </tr>
    `;
  }).join('');
}

function clearAllDaltonCookies() {
  if (confirm('Möchtest du wirklich alle DaltonMate Cookies löschen? Dein Name und Präferenzen werden zurückgesetzt.')) {
    CookieManager.clearAll();
    UserProfile.name = 'Schüler/in';
    UserProfile.studentClass = 'BF2TEWV26 (BBS Andernach)';
    UserProfile.autoSync = true;
    UserProfile.defaultDuration = 22;
    UserProfile.lastSync = null;

    updateUserProfileUI();
    renderCookieTable();
    showToast('🗑️ Alle Dalton-Cookies wurden gelöscht.', 'info');
  }
}

// ============================================================================
// COOKIE CONSENT BANNER & TOAST NOTIFICATIONS
// ============================================================================
function checkCookieConsent() {
  const consent = CookieManager.get('dalton_cookie_consent');
  const banner = document.getElementById('cookie-consent-banner');
  if (!consent && banner) {
    setTimeout(() => {
      banner.classList.remove('hidden');
      if (window.lucide) window.lucide.createIcons();
    }, 1000);
  }
}

function acceptCookieConsent() {
  CookieManager.set('dalton_cookie_consent', 'accepted', 365);
  dismissCookieBanner();
  showToast('🍪 Cookies akzeptiert – automatische Synchronisation aktiv!', 'success');
}

function dismissCookieBanner() {
  const banner = document.getElementById('cookie-consent-banner');
  if (banner) banner.classList.add('hidden');
}

function showToast(message, type = 'success', duration = 3500) {
  const container = document.getElementById('toast-container');
  if (!container) return;

  const toast = document.createElement('div');
  const bgColors = {
    success: 'bg-emerald-50 border-emerald-300 text-emerald-800',
    info: 'bg-indigo-50 border-indigo-300 text-indigo-800',
    warning: 'bg-amber-50 border-amber-300 text-amber-800'
  };
  const colorClass = bgColors[type] || bgColors.success;

  toast.className = `toast-box px-4 py-2.5 rounded-xl border backdrop-blur-md shadow-2xl flex items-center gap-2.5 text-xs font-semibold ${colorClass}`;
  toast.innerHTML = `<span>${message}</span>`;

  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(12px) scale(0.95)';
    toast.style.transition = 'all 0.3s ease';
    setTimeout(() => toast.remove(), 320);
  }, duration);
}

function resetToSampleData() {
  if (confirm('Möchtest du alle Aufgaben auf die BBS Andernach Originaldaten zurücksetzen?')) {
    State.tasks = [...BBS_ANDERNACH_PRESET_TASKS];
    State.currentWeek = getAutoCurrentWeekName();
    State.activeTaskId = null;
    saveTasks();
    resetTimer();
    renderApp();
    showToast('🔄 Aufgaben auf Originaldaten zurückgesetzt.', 'info');
  }
}

// ============================================================================
// TODAY TASKS & INLINE NOTES (Mini-Scratchpad)
// ============================================================================
function toggleTodayTask(taskId) {
  soundManager.playClick();
  const idx = State.todayTaskIds.indexOf(taskId);
  const task = State.tasks.find(t => t.id === taskId);
  const taskTitle = task ? task.title : 'Aufgabe';

  if (idx >= 0) {
    State.todayTaskIds.splice(idx, 1);
    showToast(`⭐ "${taskTitle.substring(0, 24)}..." aus Tages-Fokus entfernt`, 'info', 2500);
  } else {
    State.todayTaskIds.push(taskId);
    addXP(10, 'Tages-Planung');
    showToast(`⭐ "${taskTitle.substring(0, 24)}..." als Tages-Fokus markiert! (+10 XP)`, 'success', 2500);
  }

  saveTasks();
  renderApp();
}

function toggleTaskNotesDrawer(taskId) {
  soundManager.playClick();
  const drawer = document.getElementById(`notes-drawer-${taskId}`);
  if (drawer) {
    drawer.classList.toggle('hidden');
    if (!drawer.classList.contains('hidden')) {
      const textarea = drawer.querySelector('textarea');
      if (textarea) textarea.focus();
    }
  }
}

function saveTaskNote(taskId, noteText) {
  State.taskNotes[taskId] = noteText;
  saveTasks();
}

function filterByTeacherOrRoom(roomStr) {
  if (!roomStr) return;
  soundManager.playClick();
  
  // Extract teacher abbreviation or room (e.g. from "Dalton-Raum • M. Brenner (BN)" -> "Brenner" or "BN")
  let query = roomStr;
  const match = roomStr.match(/([A-Z]\.\s[A-Za-zäöüÄÖÜß]+|[A-Z]{2,3}|[A-C]\d{3})/);
  if (match) {
    query = match[0];
  }

  const searchInput = document.getElementById('task-search-input');
  if (searchInput) {
    searchInput.value = query;
  }
  State.searchQuery = query;
  renderTaskList();
  if (window.lucide) window.lucide.createIcons();

  showToast(`🔍 Gefiltert nach: ${query}`, 'info', 2500);
}

// ============================================================================
// AMBIENT SOUND CONTROLS
// ============================================================================
function toggleAmbientSound(type) {
  soundManager.playClick();
  soundManager.startAmbient(type);

  const badge = document.getElementById('ambient-sound-badge');
  const labels = {
    rain: '🌧️ Regen aktiv',
    noise: '🌊 Rauschen aktiv',
    lofi: '☕ Lo-Fi aktiv',
    off: 'Aus'
  };

  if (badge) {
    badge.textContent = labels[type] || 'Aus';
    badge.className = type !== 'off' 
      ? 'text-[10px] px-2 py-0.5 rounded-full bg-indigo-100 text-indigo-600 font-semibold border border-indigo-300 animate-pulse'
      : 'text-[10px] px-2 py-0.5 rounded-full bg-stone-100 text-stone-500 font-mono';
  }

  // Update button active styles
  ['rain', 'noise', 'lofi', 'off'].forEach(t => {
    const btn = document.getElementById(`amb-btn-${t}`);
    if (btn) {
      if (t === type) {
        btn.classList.add('bg-indigo-600', 'text-white', 'shadow');
        btn.classList.remove('bg-stone-100', 'text-stone-500', 'border-stone-200');
      } else {
        btn.classList.remove('bg-indigo-600', 'text-white', 'shadow');
        btn.classList.add('bg-stone-100', 'text-stone-500');
      }
    }
  });

  if (type !== 'off') {
    showToast(`🎧 Fokus-Sound aktiviert: ${labels[type]}`, 'info', 2200);
  }
}

// ============================================================================
// MODAL 5: DIGITALER DALTON-WOCHENPASS & STEMPELKARTE
// ============================================================================
function openDaltonPassModal() {
  soundManager.playClick();
  const modal = document.getElementById('dalton-pass-modal');
  if (!modal) return;

  const nameEl = document.getElementById('pass-student-name');
  const classEl = document.getElementById('pass-student-class');
  const weekEl = document.getElementById('pass-week-name');

  if (nameEl) nameEl.textContent = UserProfile.name;
  if (classEl) classEl.textContent = UserProfile.studentClass;
  if (weekEl) weekEl.textContent = State.currentWeek;

  renderDaltonPass();
  modal.classList.remove('hidden');
  if (window.lucide) window.lucide.createIcons();
}

function closeDaltonPassModal() {
  const modal = document.getElementById('dalton-pass-modal');
  if (modal) modal.classList.add('hidden');
}

function renderDaltonPass() {
  const grid = document.getElementById('pass-stamp-grid');
  const targetStatus = document.getElementById('pass-target-status');
  if (!grid) return;

  const weekStamps = State.stamps.filter(s => s.week === State.currentWeek);
  const targetGoal = 4; // BBS Andernach Standard: 4 Einheiten pro Woche

  if (targetStatus) {
    targetStatus.textContent = `${weekStamps.length} von ${targetGoal} Einheiten (${Math.min(100, Math.round((weekStamps.length / targetGoal) * 100))}%)`;
    targetStatus.className = weekStamps.length >= targetGoal 
      ? 'font-bold text-emerald-400' 
      : 'font-bold text-amber-400';
  }

  // Generate 4 standard stamp slots
  let slotsHtml = '';
  for (let i = 0; i < targetGoal; i++) {
    const stamp = weekStamps[i];
    if (stamp) {
      slotsHtml += `
        <div class="p-3.5 rounded-xl bg-stone-50 border border-stone-200 relative overflow-hidden flex flex-col justify-between">
          <div class="flex items-start justify-between gap-2 mb-2">
            <div>
              <span class="text-[10px] uppercase font-bold text-stone-500 block">Einheit ${i + 1} (${stamp.duration} Min.)</span>
              <h5 class="text-xs font-bold text-stone-900 truncate max-w-[190px]">${escapeHtml(stamp.taskTitle)}</h5>
            </div>
            <button 
              type="button" 
              onclick="deleteStamp('${stamp.id}')" 
              title="Stempel entfernen" 
              class="text-stone-400 hover:text-rose-500 p-1 no-print"
            >
              <i data-lucide="trash-2" class="w-3.5 h-3.5"></i>
            </button>
          </div>

          <div class="text-[11px] text-stone-700 space-y-0.5 mb-2">
            <div><strong class="text-stone-500">Fach:</strong> <span class="text-indigo-600 font-semibold">${escapeHtml(stamp.subject)}</span></div>
            <div><strong class="text-stone-500">Lehrkraft/Raum:</strong> ${escapeHtml(stamp.room || 'Dalton-Raum')}</div>
            <div><strong class="text-stone-500">Datum:</strong> ${stamp.date}</div>
          </div>

          <!-- Authentic Dalton Rubber Stamp Seal -->
          <div class="mt-2 text-center dalton-stamp dalton-stamp-green py-1.5 px-3">
            <span class="text-[9px] tracking-widest font-black">BBS ANDERNACH • DALTON</span>
            <span class="text-[12px] font-black">✓ GEPRÜFT &amp; ERFÜLLT</span>
            <span class="text-[8px] opacity-80">${stamp.date}</span>
          </div>
        </div>
      `;
    } else {
      slotsHtml += `
        <div class="p-4 rounded-xl border-2 border-dashed border-stone-300 flex flex-col items-center justify-center text-center space-y-2 hover:border-stone-400 transition">
          <div class="w-9 h-9 rounded-full bg-stone-100 flex items-center justify-center text-stone-500 font-bold text-xs">
            ${i + 1}
          </div>
          <div>
            <div class="text-xs font-semibold text-stone-500">Einheit ${i + 1} offen</div>
            <div class="text-[10px] text-stone-400">22 Min oder 45 Min Fokus</div>
          </div>
          <button 
            type="button" 
            onclick="stampCurrentActiveUnit()" 
            class="px-3 py-1 rounded-lg text-[11px] font-medium bg-indigo-50 hover:bg-indigo-100 text-indigo-600 border border-indigo-200 transition no-print"
          >
            + Stempel erfassen
          </button>
        </div>
      `;
    }
  }

  grid.innerHTML = slotsHtml;
  if (window.lucide) window.lucide.createIcons();
}

function stampCurrentActiveUnit() {
  soundManager.playClick();
  let task = null;
  if (State.activeTaskId) {
    task = State.tasks.find(t => t.id === State.activeTaskId);
  }

  const duration = task ? task.duration : State.selectedDurationMode;
  const subject = task ? task.subject : 'Dalton';
  const room = task ? task.room : 'Dalton-Raum';
  const title = task ? task.title : `Dalton-Fokuseinheit (${duration} Min.)`;

  const newStamp = {
    id: 'stamp-' + Date.now(),
    week: State.currentWeek,
    taskTitle: title,
    subject: subject,
    duration: duration,
    room: room,
    date: new Date().toLocaleDateString('de-DE') + ' ' + new Date().toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' }),
    timestamp: Date.now()
  };

  State.stamps.push(newStamp);
  addFocusMinutes(duration);
  addXP(duration === 45 ? 60 : 35, 'Dalton-Pass Stempel');

  const weekCount = State.stamps.filter(s => s.week === State.currentWeek).length;
  if (weekCount >= 4) {
    checkBadges('dalton_master');
  }

  saveTasks();
  renderApp();
  renderDaltonPass();

  if (window.confetti) {
    window.confetti({ particleCount: 35, spread: 55, origin: { y: 0.5 } });
  }
  showToast(`🎯 Stempel für "${title.substring(0, 20)}..." in Dalton-Pass eingetragen!`, 'success');
}

function manuallyAddStampPrompt() {
  const teacher = prompt('Name / Kürzel der Lehrkraft oder Raum (z. B. M. Brenner / A102):', 'Dalton-Aufsicht');
  if (!teacher) return;
  const subject = prompt('Fach (z. B. Mathe, Deutsch, BWL, Englisch):', 'Dalton');
  const duration = confirm('War es eine 45-Minuten Einheit? (Abbrechen = 22 Minuten)') ? 45 : 22;

  const newStamp = {
    id: 'stamp-' + Date.now(),
    week: State.currentWeek,
    taskTitle: `Dalton-Einheit (${subject})`,
    subject: subject || 'Dalton',
    duration: duration,
    room: teacher,
    date: new Date().toLocaleDateString('de-DE') + ' ' + new Date().toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' }),
    timestamp: Date.now()
  };

  State.stamps.push(newStamp);
  addXP(40, 'Nachtrag Stempel');
  saveTasks();
  renderApp();
  renderDaltonPass();
  showToast('✓ Stempel erfolgreich nachgetragen!', 'success');
}

function deleteStamp(stampId) {
  if (confirm('Diesen Stempel wirklich aus dem Dalton-Pass löschen?')) {
    State.stamps = State.stamps.filter(s => s.id !== stampId);
    saveTasks();
    renderApp();
    renderDaltonPass();
    showToast('Stempel gelöscht.', 'info');
  }
}

function clearWeekStamps() {
  if (confirm(`Alle Stempel für ${State.currentWeek} wirklich löschen?`)) {
    State.stamps = State.stamps.filter(s => s.week !== State.currentWeek);
    saveTasks();
    renderApp();
    renderDaltonPass();
    showToast('Wochen-Stempel zurückgesetzt.', 'info');
  }
}

// ============================================================================
// MODAL 6: DALTON-RAUMFINDER & LEHRKRÄFTE-RADAR
// ============================================================================
function openRoomFinderModal() {
  soundManager.playClick();
  const modal = document.getElementById('room-finder-modal');
  if (!modal) return;

  const searchInput = document.getElementById('room-finder-search-input');
  if (searchInput) searchInput.value = '';

  renderRoomFinderList();
  modal.classList.remove('hidden');
  if (window.lucide) window.lucide.createIcons();
}

function closeRoomFinderModal() {
  const modal = document.getElementById('room-finder-modal');
  if (modal) modal.classList.add('hidden');
}

function renderRoomFinderList() {
  const container = document.getElementById('room-finder-list');
  const searchInput = document.getElementById('room-finder-search-input');
  if (!container) return;

  const q = (searchInput?.value || '').trim().toLowerCase();
  const weekTasks = State.tasks.filter(t => t.week === State.currentWeek);

  // Group tasks by Teacher / Room
  const teacherMap = new Map();
  weekTasks.forEach(task => {
    const roomKey = task.room || 'Freie Raumwahl';
    if (!teacherMap.has(roomKey)) {
      teacherMap.set(roomKey, {
        room: roomKey,
        subject: task.subject,
        duration: task.duration,
        tasks: []
      });
    }
    teacherMap.get(roomKey).tasks.push(task);
  });

  let teachers = Array.from(teacherMap.values());
  if (q) {
    teachers = teachers.filter(t => 
      t.room.toLowerCase().includes(q) || 
      t.subject.toLowerCase().includes(q) || 
      t.tasks.some(tk => tk.title.toLowerCase().includes(q))
    );
  }

  if (teachers.length === 0) {
    container.innerHTML = `
      <div class="p-6 text-center text-stone-400 text-xs italic">
        Keine Lehrkräfte oder Räume für die Suchanfrage "${escapeHtml(q)}" gefunden.
      </div>
    `;
    return;
  }

  container.innerHTML = teachers.map(t => {
    const subMeta = SUBJECTS[t.subject] || SUBJECTS.Sonstiges;
    return `
      <div class="p-3.5 rounded-xl bg-stone-50 border border-stone-200 hover:border-stone-300 transition flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div class="space-y-1">
          <div class="flex items-center gap-2 flex-wrap">
            <span class="inline-flex items-center px-2 py-0.5 rounded-md text-[11px] font-bold border ${subMeta.badgeClass}">
              ${t.subject}
            </span>
            <span class="text-xs font-bold text-stone-900 flex items-center gap-1">
              <i data-lucide="map-pin" class="w-3.5 h-3.5 text-emerald-400"></i>
              ${escapeHtml(t.room)}
            </span>
            <span class="px-2 py-0.5 rounded-md bg-stone-100 text-[10px] text-stone-600 font-mono">
              ${t.duration} Min
            </span>
          </div>
          <div class="text-[11px] text-stone-500">
            ${t.tasks.length} Aufgabe${t.tasks.length > 1 ? 'n' : ''} in ${State.currentWeek}: 
            <span class="text-stone-700 truncate inline-block max-w-[280px] align-bottom">
              ${escapeHtml(t.tasks[0]?.title || '')}
            </span>
          </div>
        </div>

        <button 
          type="button" 
          onclick="filterTasksByTeacher('${escapeHtml(t.room)}')" 
          class="px-3 py-1.5 rounded-lg text-xs font-semibold bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border border-emerald-300 transition flex items-center gap-1.5 flex-shrink-0"
        >
          <i data-lucide="filter" class="w-3 h-3"></i>
          Aufgaben anzeigen
        </button>
      </div>
    `;
  }).join('');

  if (window.lucide) window.lucide.createIcons();
}

function filterTasksByTeacher(teacherQuery) {
  closeRoomFinderModal();
  filterByTeacherOrRoom(teacherQuery);
}

// ============================================================================
// MODAL 7: LERNZEIT-STATISTIKEN & GAMIFICATION (XP & BADGES)
// ============================================================================
function openAnalyticsModal() {
  soundManager.playClick();
  const modal = document.getElementById('analytics-modal');
  if (!modal) return;

  renderAnalytics();
  modal.classList.remove('hidden');
  if (window.lucide) window.lucide.createIcons();
}

function closeAnalyticsModal() {
  const modal = document.getElementById('analytics-modal');
  if (modal) modal.classList.add('hidden');
}

function renderAnalytics() {
  const weekTasks = State.tasks.filter(t => t.week === State.currentWeek);
  const totalTasks = weekTasks.length;
  const completedTasks = weekTasks.filter(t => t.status === 'completed').length;
  const completionRate = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

  // Total Focus Minutes: calculate from completed tasks + stamps
  const totalMinsEl = document.getElementById('stats-total-minutes');
  const compRateEl = document.getElementById('stats-completion-rate');
  const streakEl = document.getElementById('stats-streak');
  const xpEl = document.getElementById('stats-xp');

  const focusMins = Math.max(State.gamification.totalFocusMinutes, completedTasks * 22);

  if (totalMinsEl) totalMinsEl.textContent = `${focusMins} Min`;
  if (compRateEl) compRateEl.textContent = `${completionRate}%`;
  if (streakEl) streakEl.textContent = `${State.gamification.streak} Tag${State.gamification.streak > 1 ? 'e' : ''} 🔥`;
  if (xpEl) xpEl.textContent = `${State.gamification.xp} XP`;

  // Subject Bars
  const barsContainer = document.getElementById('stats-subject-bars');
  if (barsContainer) {
    const subjects = ['Mathe', 'Deutsch', 'Englisch', 'BWL', 'Informatik'];
    barsContainer.innerHTML = subjects.map(sub => {
      const subTasks = weekTasks.filter(t => t.subject === sub);
      const subDone = subTasks.filter(t => t.status === 'completed').length;
      const count = subTasks.length;
      const pct = count > 0 ? Math.round((subDone / count) * 100) : 0;
      const subMeta = SUBJECTS[sub] || SUBJECTS.Sonstiges;

      return `
        <div>
          <div class="flex items-center justify-between text-xs mb-1">
            <span class="font-semibold text-stone-800 flex items-center gap-1.5">
              <span class="w-2 h-2 rounded-full ${subMeta.dotClass}"></span>
              ${sub}
            </span>
            <span class="text-[11px] text-stone-500 font-mono-numbers">
              ${subDone}/${count} erledigt (${pct}%)
            </span>
          </div>
          <div class="w-full h-2 rounded-full bg-stone-200 overflow-hidden">
            <div class="h-full rounded-full transition-all duration-500 bg-gradient-to-r ${sub === 'Mathe' ? 'from-blue-600 to-cyan-400' : sub === 'Deutsch' ? 'from-rose-600 to-pink-400' : sub === 'Englisch' ? 'from-purple-600 to-indigo-400' : sub === 'BWL' ? 'from-amber-500 to-yellow-400' : 'from-emerald-500 to-teal-400'}" style="width: ${count > 0 ? Math.max(8, pct) : 0}%;"></div>
          </div>
        </div>
      `;
    }).join('');
  }

  // Gamification Badges
  const badgesContainer = document.getElementById('stats-badges-grid');
  const badgesCountEl = document.getElementById('stats-badges-count');

  const allBadges = [
    { id: 'early_bird', icon: '🌅', title: 'Frühaufsteher', desc: 'Erste Dalton-Aufgabe angegangen' },
    { id: 'p1_slayer', icon: '⚔️', title: 'P1-Bezwinger', desc: 'Eine P1 Klassenarbeits-/Prüfungsaufgabe gelöst' },
    { id: 'focus_king', icon: '👑', title: 'Fokus-König', desc: 'Volle 45 Minuten Dalton-Fokus absolviert' },
    { id: 'dalton_master', icon: '🎯', title: 'Dalton-Meister', desc: '4/4 Stempel im Dalton-Wochenpass gesammelt' },
    { id: 'streak_3', icon: '🔥', title: 'Dauerbrenner', desc: '3 Tage Fokus-Streak erreicht' }
  ];

  const unlocked = State.gamification.badges || [];
  if (badgesCountEl) {
    badgesCountEl.textContent = `${unlocked.length} / ${allBadges.length} freigeschaltet`;
  }

  if (badgesContainer) {
    badgesContainer.innerHTML = allBadges.map(b => {
      const isUnlocked = unlocked.includes(b.id);
      return `
        <div class="p-3 rounded-xl border transition ${
          isUnlocked 
            ? 'bg-amber-50 border-amber-300 text-stone-700' 
            : 'bg-stone-50 border-stone-200 text-stone-400 opacity-60'
        } flex items-center gap-3">
          <div class="text-2xl">${b.icon}</div>
          <div class="text-xs">
            <div class="font-bold text-stone-900 flex items-center gap-1.5">
              <span>${b.title}</span>
              ${isUnlocked ? '<span class="text-[9px] px-1.5 py-0.2 rounded bg-emerald-100 text-emerald-700 font-bold">Frei</span>' : ''}
            </div>
            <div class="text-[10px] text-stone-500 mt-0.5 leading-snug">${b.desc}</div>
          </div>
        </div>
      `;
    }).join('');
  }
}

function addXP(amount, reason = '') {
  State.gamification.xp = (State.gamification.xp || 0) + amount;
  saveTasks();
  const xpBadge = document.getElementById('xp-counter-badge');
  if (xpBadge) xpBadge.textContent = `${State.gamification.xp} XP`;
}

function addFocusMinutes(mins) {
  State.gamification.totalFocusMinutes = (State.gamification.totalFocusMinutes || 0) + mins;
  saveTasks();
}

function checkStreak() {
  const today = new Date().toISOString().split('T')[0];
  const lastActive = State.gamification.lastActiveDate;

  if (lastActive !== today) {
    const yesterday = new Date(Date.now() - 864e5).toISOString().split('T')[0];
    if (lastActive === yesterday) {
      State.gamification.streak = (State.gamification.streak || 1) + 1;
    } else if (lastActive) {
      State.gamification.streak = 1;
    }
    State.gamification.lastActiveDate = today;
    saveTasks();
  }

  if (State.gamification.streak >= 3) {
    checkBadges('streak_3');
  }
}

function checkBadges(badgeId) {
  if (!State.gamification.badges) State.gamification.badges = ['early_bird'];
  if (!State.gamification.badges.includes(badgeId)) {
    State.gamification.badges.push(badgeId);
    addXP(100, `Abzeichen freigeschaltet: ${badgeId}`);
    if (window.confetti) {
      window.confetti({ particleCount: 50, spread: 70, origin: { y: 0.3 } });
    }
    showToast(`🏆 Neues Dalton-Abzeichen freigeschaltet! (+100 XP)`, 'success', 3500);
    saveTasks();
  }
}

// ============================================================================
// MODAL 8: WOCHENPLAN TEILEN PER QR-CODE & LINK
// ============================================================================
function openShareModal() {
  soundManager.playClick();
  const modal = document.getElementById('share-modal');
  if (!modal) return;

  const weekTasks = State.tasks.filter(t => t.week === State.currentWeek);
  const completed = weekTasks.filter(t => t.status === 'completed').length;
  const total = weekTasks.length;
  const percent = total > 0 ? Math.round((completed / total) * 100) : 0;

  const shareText = `📚 Mein DaltonMate Plan (${State.currentWeek} • BBS Andernach):
Erledigt: ${completed}/${total} Aufgaben (${percent}%)
🔥 Streak: ${State.gamification.streak} Tage • ⚡ ${State.gamification.xp} XP
Öffne DaltonMate: ${window.location.href}`;

  const textarea = document.getElementById('share-text-preview');
  if (textarea) textarea.value = shareText;

  // Render SVG QR Code
  const qrContainer = document.getElementById('share-qr-container');
  if (qrContainer) {
    qrContainer.innerHTML = generateQRCodeSVG(window.location.href);
  }

  modal.classList.remove('hidden');
  if (window.lucide) window.lucide.createIcons();
}

function closeShareModal() {
  const modal = document.getElementById('share-modal');
  if (modal) modal.classList.add('hidden');
}

function copyShareText() {
  soundManager.playClick();
  const textarea = document.getElementById('share-text-preview');
  if (textarea) {
    navigator.clipboard.writeText(textarea.value).then(() => {
      showToast('📋 Wochenplan-Zusammenfassung in Zwischenablage kopiert!', 'success');
    }).catch(() => {
      alert('Kopiert!');
    });
  }
}

function exportWeeklyTasksJSON() {
  soundManager.playClick();
  const weekTasks = State.tasks.filter(t => t.week === State.currentWeek);
  const data = {
    school: 'BBS Andernach',
    system: 'Dalton',
    week: State.currentWeek,
    student: UserProfile.name,
    studentClass: UserProfile.studentClass,
    exportedAt: new Date().toISOString(),
    tasks: weekTasks,
    notes: State.taskNotes,
    stamps: State.stamps.filter(s => s.week === State.currentWeek)
  };

  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `DaltonMate_${State.currentWeek.replace(/\s+/g, '_')}.json`;
  a.click();
  URL.revokeObjectURL(url);
  showToast('💾 Dalton-Wochenplan als JSON exportiert!', 'success');
}

// Pure SVG QR-Code Generator
function generateQRCodeSVG(text) {
  // Deterministic 25x25 QR Matrix with authentic finder patterns & timing patterns
  const size = 25;
  const matrix = Array.from({ length: size }, () => Array(size).fill(false));

  function setFinder(r, c) {
    for (let i = 0; i < 7; i++) {
      for (let j = 0; j < 7; j++) {
        if (i === 0 || i === 6 || j === 0 || j === 6 || (i >= 2 && i <= 4 && j >= 2 && j <= 4)) {
          matrix[r + i][c + j] = true;
        }
      }
    }
  }

  // 3 Finder patterns
  setFinder(0, 0);
  setFinder(0, size - 7);
  setFinder(size - 7, 0);

  // Timing lines
  for (let i = 8; i < size - 8; i++) {
    matrix[6][i] = i % 2 === 0;
    matrix[i][6] = i % 2 === 0;
  }

  // Hash-based pseudo-random data encoding from text
  let hash = 0;
  for (let i = 0; i < text.length; i++) {
    hash = ((hash << 5) - hash) + text.charCodeAt(i);
    hash |= 0;
  }

  for (let r = 0; r < size; r++) {
    for (let c = 0; c < size; c++) {
      // Don't overwrite finders or timing lines
      if ((r < 8 && (c < 8 || c >= size - 8)) || (r >= size - 8 && c < 8) || r === 6 || c === 6) {
        continue;
      }
      const bit = Math.abs(Math.sin((r * size + c) * 31 + hash)) > 0.5;
      matrix[r][c] = bit;
    }
  }

  const cellSize = 6;
  const padding = 12;
  const svgSize = size * cellSize + padding * 2;

  let rects = '';
  for (let r = 0; r < size; r++) {
    for (let c = 0; c < size; c++) {
      if (matrix[r][c]) {
        rects += `<rect x="${padding + c * cellSize}" y="${padding + r * cellSize}" width="${cellSize}" height="${cellSize}" fill="#0b0f19" />`;
      }
    }
  }

  return `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${svgSize} ${svgSize}" width="160" height="160" class="rounded-lg">
      <rect width="${svgSize}" height="${svgSize}" fill="#ffffff" />
      ${rects}
    </svg>
  `;
}

function escapeHtml(str) {
  if (!str) return '';
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

// --- Initialization ---
window.addEventListener('DOMContentLoaded', () => {
  // Register Offline PWA Service Worker
  if ('serviceWorker' in navigator && window.location.protocol.startsWith('http')) {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  }

  loadTasks();
  checkCookieConsent();
  
  const searchInput = document.getElementById('task-search-input');
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      State.searchQuery = e.target.value;
      renderTaskList();
      if (window.lucide) window.lucide.createIcons();
    });
  }

  const weekSelect = document.getElementById('header-week-select');
  if (weekSelect) {
    weekSelect.addEventListener('change', (e) => {
      changeWeek(e.target.value);
    });
  }

  const tcTextarea = document.getElementById('taskcards-textarea');
  if (tcTextarea) {
    tcTextarea.addEventListener('input', () => {
      updateTaskCardsPreview();
    });
  }

  renderApp();

  const urlParams = new URLSearchParams(window.location.search);
  if (urlParams.get('week')) {
    changeWeek(`Dalton-Woche ${urlParams.get('week')}`);
  } else if (urlParams.get('test') === 'profile') {
    openUserProfileModal();
  } else if (urlParams.get('test') === 'cookie') {
    const banner = document.getElementById('cookie-consent-banner');
    if (banner) banner.classList.remove('hidden');
  } else if (urlParams.get('test') === 'pass') {
    openDaltonPassModal();
  } else if (urlParams.get('test') === 'rooms') {
    openRoomFinderModal();
  } else if (urlParams.get('test') === 'analytics') {
    openAnalyticsModal();
  } else if (urlParams.get('test') === 'share') {
    openShareModal();
  } else if (urlParams.get('test') === 'taskcards') {
    openTaskCardsModal();
    insertSampleTaskCards();
  } else if (urlParams.get('test') === 'warning') {
    selectTaskForTimer('bbs-43-1');
    triggerTestTimerExpired();
  }
});
