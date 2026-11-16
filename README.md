# DaltonMate – Dalton Fokus- & Aufgabenplaner

<p align="center">
  <img src="https://img.shields.io/badge/Version-2.0.0-indigo?style=for-the-badge" alt="Version 2.0" />
  <img src="https://img.shields.io/badge/Design-Soft_Cream_%26_Icons-amber?style=for-the-badge" alt="Cream Design" />
  <img src="https://img.shields.io/badge/PWA-Offline_Ready-emerald?style=for-the-badge" alt="PWA Ready" />
  <img src="https://img.shields.io/badge/Schule-BBS_Andernach-blue?style=for-the-badge" alt="BBS Andernach" />
  <img src="https://img.shields.io/badge/License-MIT-slate?style=for-the-badge" alt="License MIT" />
</p>

> **DaltonMate** ist eine moderne, interaktive Web-Anwendung (PWA) für Schülerinnen und Schüler im Dalton-System (speziell optimiert für die **BBS Andernach** und TaskCards-gestützte Dalton-Schulen). Entwickelt für selbstverantwortliches Lernen, Zeiteinteilung und nahtlosen Aufgabenabgleich.

---

## 📸 Vorschau & Design System

![DaltonMate Soft Cream Dashboard](screenshot_cream_dashboard.png)

- **🎨 Farbpalette & Atmosphäre**: Warmes Creme (`#f7f4ee`), Reinweiß (`#ffffff`) mit weichen Sand-/Hafer-Bordüren (`#e5dfd3`), reflexionsarmes Tief-Anthrazit für ermüdungsfreies Lesen.
- **✨ Icon-First Minimalismus**: Kompakte Status-Pills (`📋 Alle`, `⭐ Heute`, `⭕ Offen`, `✅ Erledigt`, `⚠️ Lehrer`), Schnellzugriff (`🏆 Pass`, `🗺️ Räume`, `📊 Stats`, `🔗 Teilen`).

---

## ⚡ Kernfunktionen im Überblick

### 1. 🤖 TaskCards AutoParser Hub
- Analysiert das offizielle TaskCards-Board der BBS Andernach:
  `https://bbsandernach.taskcards.app/#/board/6e34ee11-7d31-4170-98b3-7af3803d8bea/view?token=d8a66275-f609-433f-9745-354fd811711c`
- **1-Klick-Synchronisation**: Lädt automatisch echte BBS-Aufgaben der gewählten Schulwoche.
- **Clipboard & Text-Parser**: Erkennt Fächer (`BU/BWL`, `Mathe`, `Deutsch`, `Englisch`, `Informatik`), Lehrkräfte mit Kürzel (`M. Brenner (BN)`, `D. Makosch (MA)` etc.), Dalton-Dauern (`22 Min.` / `45 Min.`) und Lernwochen (`🔵LW 09: 19.10. - 23.10. (43. KW)🔵`).
- **Pädagogische Prioritäten**: Automatische Einstufung in `P1` (Klassenarbeit / Prüfung), `P2` (Übung) und `P3` (Einführung).

### 2. ⏱ Dalton Fokus-Timer
- **22 Min (Kurzzeit)** vs. **45 Min (Vertiefung)** gemäß Dalton-Pädagogik.
- Großes animiertes SVG-Zifferblatt mit sanfter Zeitanzeige.
- Integrierter Synthesizer für Konzentrations-Sounds (🌧️ Regen, 🌊 Rauschen, ☕ Lo-Fi, 🔇 Aus) via Web Audio API.
- **Dalton-Warnbox bei 00:00**:
  - *"Zeit abgelaufen! Wenn du nicht fertig bist, gib dem Fachlehrer Bescheid, um die Aufgabe anzupassen."*
  - Generiert automatisch den personalisierten **Dalton-Rückmeldezettel** zum Ausdrucken oder Kopieren für Microsoft Teams / E-Mail.

### 3. 📋 Digitaler Dalton-Wochenpass & Stempelkarte
- Erfasst das wöchentliche Pflicht-Kontingent (4 Einheiten).
- **Authentischer Dalton-Stempel**: Grünes Siegel (*„BBS ANDERNACH • DALTON GEPRÜFT“*) nach jeder Fokus-Einheit.
- **Druckfertiger A4-Wochenpass**: Mit 1 Klick auf *„Als A4-Wochenpass drucken“* – inklusive offizieller Unterschriftsfelder für Fachlehrer und Erziehungsberechtigte.

### 4. 🗺️ Dalton-Raumfinder & Lehrkräfte-Radar
- Zeigt in Echtzeit, welcher Fachlehrer in welchem Dalton-Raum (z. B. `A102`, `C204`, `B008`) sitzt und welche Fächer betreut werden.
- 1-Klick-Filterung des Dashboards nach ausgewählter Lehrkraft.

### 5. 📊 Lernzeit-Statistiken & Gamification
- Verfolgt absolvierte Fokusminuten, Erledigt-Quote und tägliche Dalton-Streak (`🔥 1 Tag`).
- Verdiente Erfahrungspunkte (`⚡ 100 XP`) und freischaltbare Dalton-Erfolge (*Frühaufsteher*, *P1-Bezwinger*, *Fokus-König*, *Dalton-Meister*).

### 6. 🍪 DSGVO-konforme Cookie-Speicherung & Auto-Sync
- Speichert Schülerprofil (Name, Klasse `BF2TEWV26`) und Einstellungen transparent lokal.
- Beim Öffnen der Website wird automatisch die aktuelle Kalenderwoche ermittelt und die Aufgaben auf den neuesten Stand gebracht.
- Inklusive Live Cookie-Inspektor.

### 7. 📱 PWA & Offline-Support
- Funktioniert vollständig ohne Internetverbindung (`sw.js` Service Worker).
- Kann auf Android, iOS, Windows und Mac als native App zum Startbildschirm hinzugefügt werden.

---

## 🚀 Schnellstart & Installation

### Option A: Direkt im Browser ausführen (Kein Build nötig)
```bash
# Repository klonen
git clone https://github.com/DEIN-TEAM/daltonmate.git
cd daltonmate

# Datei im Standard-Browser öffnen
open index.html
```

### Option B: Über lokalen Webserver starten (Empfohlen)
```bash
# Mit Node.js npx serve
npx serve . -l 3000

# ODER mit Python
python3 -m http.server 3000
```
Öffne im Browser: [http://localhost:3000](http://localhost:3000)

---

## 🐙 Projekt zu GitHub exportieren (Schritt-für-Schritt)

Wenn du das Projekt auf dein eigenes GitHub-Konto oder eine Team-Organisation pushen möchtest:

### 1. Neues Repository auf GitHub erstellen
1. Gehe auf [github.com/new](https://github.com/new).
2. Vergib den Namen `daltonmate`.
3. Wähle **Public** oder **Private** (Häkchen bei *Initialize with README* weglassen).
4. Klicke auf **Create repository**.

### 2. Lokales Repository mit GitHub verbinden
Führe in diesem Projektordner folgende Befehle aus:

```bash
# 1. Lokales Git initialisieren (falls noch nicht geschehen)
git init -b main

# 2. Alle Dateien hinzufügen und committen
git add .
git commit -m "feat: Initialer Release DaltonMate v2.0 mit Soft Cream UI & BBS Andernach AutoParser"

# 3. Mit deinem GitHub-Repository verknüpfen (ersetze USERNAME mit deinem GitHub-Namen)
git remote add origin https://github.com/USERNAME/daltonmate.git

# 4. Zu GitHub hochladen
git push -u origin main
```

### 3. Kostenloses Hosting über GitHub Pages aktivieren (Optional)
In diesem Repository ist bereits die Datei [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) enthalten.
1. Gehe im GitHub Repository auf **Settings** ➔ **Pages**.
2. Wähle unter *Source* die Option **GitHub Actions**.
3. Nach jedem `git push` ist deine Website unter `https://USERNAME.github.io/daltonmate/` weltweit erreichbar!

---

## 🛠 Standalone CLI AutoParser (`autoparser.py`)

Für automatisierte Exporte oder Lehrkräfte steht das Python-Skript [`autoparser.py`](autoparser.py) bereit:

```bash
# Aktuelle Woche (z. B. KW 43) parsen und als JSON exportieren
python3 autoparser.py --week 43

# Alle 460+ Aufgaben des gesamten Schuljahres parsen
python3 autoparser.py --all -o alle_aufgaben.json

# Beliebigen Text direkt über die Kommandozeile parsen
python3 autoparser.py --text "Mathe - D. Makosch - 45 Min. 🔵LW 09: (43. KW)🔵 S. 45 Nr. 2a-d"
```

---

## 👥 Mitwirken im Team

Bitte beachte unseren [Contribution & Collaboration Guide (CONTRIBUTING.md)](CONTRIBUTING.md) bezüglich Branching-Konventionen, Pull Requests und Code-Stil.

---

## 📄 Lizenz

Dieses Projekt steht unter der [MIT-Lizenz](LICENSE). Entwickelt für die schulische und pädagogische Nutzung im Dalton-System.
