# DaltonMate – Team Contribution & Collaboration Guide

Willkommen im DaltonMate Entwickler-Team! Diese Richtlinie beschreibt unseren gemeinsamen Git- und Entwicklungs-Workflow.

---

## 🚀 Schnelleinstieg für Teammitglieder

1. **Repository klonen**:
   ```bash
   git clone https://github.com/DEIN-TEAM/daltonmate.git
   cd daltonmate
   ```

2. **Lokal starten**:
   - Entweder direkt im Browser öffnen:
     ```bash
     open index.html
     ```
   - Oder per lokalem Webserver (empfohlen für PWA & Service Worker Tests):
     ```bash
     npx serve . -l 3000
     # oder mit Python:
     python3 -m http.server 3000
     ```
   - URL im Browser öffnen: `http://localhost:3000`

---

## 🌿 Git-Branching & Workflow

Wir arbeiten mit dem standardmäßigen **Feature-Branch Workflow**:

1. **Immer vom aktuellen `main`-Branch starten**:
   ```bash
   git checkout main
   git pull origin main
   ```

2. **Eigenen Branch anlegen**:
   - Neue Features: `git checkout -b feature/mein-feature` (z. B. `feature/kalender-export`)
   - Bugfixes: `git checkout -b fix/timer-sound`
   - UI / Design: `git checkout -b ui/dark-mode-toggle`

3. **Saubere Commits schreiben (Conventional Commits)**:
   ```bash
   git add .
   git commit -m "feat: Neuer SVG Export für Dalton-Wochenpass"
   git commit -m "fix: Erkennung von Lehrer-Kürzeln im AutoParser korrigiert"
   ```

4. **Branch zu GitHub pushen & Pull Request öffnen**:
   ```bash
   git push -u origin feature/mein-feature
   ```
   Öffne anschließend auf GitHub einen Pull Request (PR) in den `main`-Branch und lass ihn von mindestens einem Teammitglied reviewen.

---

## 📁 Projektstruktur

```
daltonmate/
├── index.html                 # Haupt-UI (Tailwind CSS, Lucide Icons, Soft-Cream Design)
├── styles.css                 # Glassmorphism, Theme-Variablen & Print-Stylesheets
├── app.js                     # Gesamte Geschäftslogik, State, Timer, Cookies, Parser
├── autoparser.py              # Standalone Python CLI Parser für TaskCards
├── manifest.webmanifest       # PWA Manifest (Offline-Installierbar)
├── sw.js                      # Service Worker (Offline Cache & PWA)
├── tasks_bbsandernach.json    # Bereinigte Original-Aufgaben (KW 42-45)
├── tasks_bbsandernach_all.json# Alle 460+ BBS Andernach Schuljahresaufgaben
├── package.json               # Team Scripts & Metadaten
├── .gitignore                 # Ausgeschlossene Dateien (.DS_Store, Cache etc.)
└── .github/
    └── workflows/
        └── deploy.yml         # GitHub Actions Auto-Deployment zu GitHub Pages
```

---

## 🎨 Design-Richtlinien (Soft Cream & Icon-First)

- **Farbpalette**:
  - Hintergrund: Warm Cream (`#f7f4ee`)
  - Karten: Reinweiß (`#ffffff`) mit Sand-Bordüren (`#e5dfd3`)
  - Primärtext: Tiefes Schiefer-Anthrazit (`#1c1917` / `text-stone-900`)
  - Sekundärtext: Muted Stone (`#78716c` / `text-stone-500`)
  - Akzente: Indigo (`#4f46e5`), Amber (`#d97706`), Emerald (`#059669`)
- **Icon-First UI**:
  - Buttons und Filter immer mit passenden Icons / Emojis versehen (`📋 Alle`, `⭐ Heute`, `⭕ Offen`, `✅ Erledigt`, `⚠️ Lehrer`).
  - Texte kompakt, lesbar und selbsterklärend halten.

---

## 🧪 Lokale Tests vor dem Push

1. **JavaScript Syntax-Prüfung**:
   ```bash
   node -c app.js
   ```
2. **AutoParser Test**:
   ```bash
   python3 autoparser.py --text "Mathe - D. Makosch - 45 Min. 🔵LW 09: (43. KW)🔵 S. 45 Nr. 2a-d"
   ```
3. **Visueller Check**:
   - Prüfen, ob der 22/45 Min. Fokus-Timer läuft.
   - Prüfen, ob der Dalton-Pass Stempel eintragen kann.
   - Prüfen, ob der Raumfinder nach Lehrern filtert.

Viel Erfolg bei der Teamarbeit! 🚀
