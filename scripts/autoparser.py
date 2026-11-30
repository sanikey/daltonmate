#!/usr/bin/env python3
"""
DaltonMate AutoParser für BBS Andernach TaskCards
Board: BF2TEWV26_Daltonpläne_SJ2627
URL: https://bbsandernach.taskcards.app/#/board/6e34ee11-7d31-4170-98b3-7af3803d8bea/view?token=d8a66275-f609-433f-9745-354fd811711c

Dieser Parser extrahiert vollautomatisch alle Fächer, Lehrkräfte, Dalton-Dauern (22/45 Min),
Lernwochen (LW), Kalenderwochen (KW) und Aufgabenstellungen aus TaskCards.
"""

import sys
import os
import re
import json
import argparse
import subprocess

DEFAULT_BOARD_URL = "https://bbsandernach.taskcards.app/#/board/6e34ee11-7d31-4170-98b3-7af3803d8bea/view?token=d8a66275-f609-433f-9745-354fd811711c"
LOCAL_DUMP_FILE = "/Users/andrej/.gemini/antigravity/scratch/daltonmate/inspect/taskcards_dump.html"

# Mapping for standard DaltonMate subjects
SUBJECT_MAP = {
    "BU": "BWL", # Betrieblicher Unterricht / Kaufmännisch / Technik
    "MATHE": "Mathe",
    "MATHEMATIK": "Mathe",
    "DEUTSCH": "Deutsch",
    "ENGLISCH": "Englisch",
    "ENGLISH": "Englisch",
    "RELIGION": "Sonstiges",
    "SOZIALKUNDE": "BWL",
    "INFORMATIK": "Informatik",
    "WIRTSCHAFT": "BWL"
}

def clean_html_text(html_content):
    """Konvertiert HTML-Markup in saubere Textzeilen."""
    text = re.sub(r'<(div|p|h[1-6]|li|br|section|article)[^>]*>', '\n', html_content, flags=re.IGNORECASE)
    text = re.sub(r'<[^>]+>', ' ', text)
    text = text.replace('&nbsp;', ' ').replace('&amp;', '&').replace('&quot;', '"').replace('&lt;', '<').replace('&gt;', '>')
    lines = [re.sub(r'\s+', ' ', line).strip() for line in text.split('\n')]
    return [l for l in lines if l]

def parse_taskcards_lines(lines):
    """
    Analysiert den strukturierten Inhalt des BBS Andernach TaskCards Boards.
    Format-Schema der BBS Andernach:
      1. Spalten-Kopf: [Fach] (z. B. BU, Deutsch, Mathe, Englisch)
      2. Lehrkraft & Dauer: [Name (Kürzel) - 22/45 Min.] (z. B. "M. Brenner (BN) - 22 Min.")
      3. Karten-Header: 🔵LW [Lernwoche]: [Datum] ([Kalenderwoche]. KW)🔵
      4. Karten-Inhalt: Aufgabenstellung, Buchseiten, Teams-Hinweise, Materialien
    """
    tasks = []
    
    current_subject_raw = "Allgemein"
    current_subject_category = "Sonstiges"
    current_teacher = "Fachlehrkraft"
    current_duration = 22
    current_phase = "Phase 2"
    
    teacher_pattern = re.compile(r'([A-Z]\.\s*[A-Za-zäöüß]+.*?)\s*-\s*(\d{2})\s*Min', re.IGNORECASE)
    lw_pattern = re.compile(r'🔵?\s*LW\s*(\d{1,2})[:\.]?\s*(\d{2}\.\d{2}\.?\s*-\s*\d{2}\.\d{2}\.?)\s*\(([0-9]{1,2})\.\s*KW\)\s*🔵?', re.IGNORECASE)

    known_subjects = ["BU", "Mathe", "Mathematik", "Deutsch", "Englisch", "Religion", "Sozialkunde", "Informatik"]

    i = 0
    total_lines = len(lines)
    
    while i < total_lines:
        line = lines[i]

        # 1. Spaltenerkennung (Fach & Lehrkraft)
        matched_subject = None
        for s in known_subjects:
            if line.strip().lower() == s.lower():
                matched_subject = s
                break
        
        if matched_subject and i + 1 < total_lines:
            next_line = lines[i+1]
            m_teacher = teacher_pattern.search(next_line)
            if m_teacher:
                current_subject_raw = matched_subject
                current_subject_category = SUBJECT_MAP.get(matched_subject.upper(), "Sonstiges")
                current_teacher = m_teacher.group(1).replace('&amp;', '&').strip()
                current_duration = int(m_teacher.group(2))
                i += 2
                continue

        # Phasen-Erkennung
        if line.startswith("Phase ") or "bis Weihnachtsferien" in line or "bis Herbstferien" in line:
            current_phase = line.strip()

        # 2. Karten-Erkennung (🔵LW 09: 19.10. - 23.10. (43. KW)🔵)
        m_lw = lw_pattern.search(line)
        if not m_lw and "LW " in line and "KW" in line:
            m_lw = re.search(r'LW\s*(\d{1,2}).*?\((\d{1,2})\.\s*KW\)', line)

        if m_lw:
            lw_num = int(m_lw.group(1))
            kw_num = int(m_lw.group(m_lw.lastindex))
            date_range = m_lw.group(2) if m_lw.lastindex >= 2 and m_lw.group(2) else ""

            # Folgezeilen sammeln
            desc_parts = []
            attachments = []
            j = i + 1

            while j < total_lines:
                cand = lines[j]
                if lw_pattern.search(cand) or ("LW " in cand and "KW" in cand and "🔵" in cand):
                    break
                if any(cand.strip().lower() == s.lower() for s in known_subjects) and j+1 < total_lines and "Min" in lines[j+1]:
                    break
                if cand.startswith("Phase ") or "Kompetenzentwicklung" in cand or "Klassenunterricht" in cand:
                    break
                if cand.endswith('.pdf') or cand.endswith('.docx') or cand.endswith('.xlsx'):
                    attachments.append(cand)
                elif not cand.startswith('.erd_') and not cand.startswith('@-webkit') and not cand.startswith('/*'):
                    desc_parts.append(cand)
                j += 1

            raw_desc = " ".join(desc_parts).strip()
            title_prefix = f"[{current_subject_raw}]"
            
            if not raw_desc:
                title = f"{title_prefix} Daltonauftrag {current_teacher}"
                desc = f"Dalton-Aufgabe für LW {lw_num:02d} ({kw_num}. KW) bei {current_teacher}."
            else:
                first_sentence = raw_desc.split('.')[0]
                if len(first_sentence) > 55:
                    title = f"{title_prefix} {first_sentence[:55]}..."
                else:
                    title = f"{title_prefix} {first_sentence}"
                desc = raw_desc

            if attachments:
                desc += f" (Material: {', '.join(attachments)})"

            priority = "P2"
            desc_lower = desc.lower()
            if any(k in desc_lower for k in ["klassenarbeit", "spickzettel", "prüfung", "rezension", "wichtig", "abgabe", "test"]):
                priority = "P1"
            elif any(k in desc_lower for k in ["kein dalton", "einführungswoche", "kein klassenunterricht", "entfall", "praktikum"]):
                priority = "P3"

            task_obj = {
                "id": f"tc-bbs-{kw_num}-{lw_num}-{abs(hash(current_teacher + current_subject_raw)) % 10000}",
                "title": title,
                "description": desc,
                "subject": current_subject_category,
                "subject_raw": current_subject_raw,
                "teacher": current_teacher,
                "room": f"Dalton-Raum • {current_teacher}",
                "week": f"Dalton-Woche {kw_num}",
                "kw": kw_num,
                "lw": f"LW {lw_num:02d}",
                "date_range": date_range.strip(),
                "duration": current_duration,
                "priority": priority,
                "phase": current_phase,
                "status": "open",
                "createdAt": 1729672800000
            }

            tasks.append(task_obj)
            i = j - 1

        i += 1

    return tasks

def fetch_taskcards_board(url):
    """Lädt die TaskCards-Webseite mit Brave/Chromium Headless herunter."""
    temp_output = "/Users/andrej/.gemini/antigravity/scratch/daltonmate/inspect/taskcards_dump.html"
    print(f"[*] Rufe TaskCards Live-Board ab: {url} ...")
    
    cmd = [
        "/Applications/Brave Browser.app/Contents/MacOS/Brave Browser",
        "--headless",
        "--disable-gpu",
        "--run-all-compositor-stages-before-draw",
        "--virtual-time-budget=8000",
        "--dump-dom",
        url
    ]
    
    try:
        res = subprocess.run(cmd, stdout=subprocess.PIPE, stderr=subprocess.PIPE, text=True, timeout=30)
        if res.stdout and len(res.stdout) > 5000:
            with open(temp_output, "w", encoding="utf-8") as f:
                f.write(res.stdout)
            print(f"[+] TaskCards-DOM erfolgreich geladen ({len(res.stdout)} Bytes).")
            return res.stdout
    except Exception as e:
        print(f"[-] Fehler beim Headless-Abruf: {e}")
    
    if os.path.exists(LOCAL_DUMP_FILE):
        print(f"[*] Verwende lokalen Cache-Dump: {LOCAL_DUMP_FILE}")
        with open(LOCAL_DUMP_FILE, "r", encoding="utf-8") as f:
            return f.read()

    return None

def main():
    parser = argparse.ArgumentParser(description="DaltonMate AutoParser für BBS Andernach TaskCards")
    parser.add_argument("url", nargs="?", default=DEFAULT_BOARD_URL, help="TaskCards Board URL")
    parser.add_argument("--week", "-w", type=int, default=43, help="Kalenderwoche filtern (z.B. 43 für Dalton-Woche 43)")
    parser.add_argument("--all", action="store_true", help="Alle Kalenderwochen parsen")
    parser.add_argument("--output", "-o", default="tasks_bbsandernach.json", help="JSON-Ausgabedatei")
    parser.add_argument("--text", "-t", help="Direkt rohen Text parsen statt URL")
    args = parser.parse_args()

    print("=" * 65)
    print("   DaltonMate AutoParser – BBS Andernach TaskCards")
    print("=" * 65)

    if args.text:
        lines = [l.strip() for l in args.text.split("\n") if l.strip()]
    else:
        if os.path.exists(LOCAL_DUMP_FILE) and not args.url.startswith("http"):
            with open(args.url, "r", encoding="utf-8") as f:
                html = f.read()
        else:
            html = fetch_taskcards_board(args.url)
            if not html:
                print("[-] Konnte Board nicht laden.")
                sys.exit(1)
        lines = clean_html_text(html)

    tasks = parse_taskcards_lines(lines)
    print(f"[+] Gesamtanzahl erkannter Aufgaben im Board: {len(tasks)}")

    # Filtern nach Woche
    if not args.all and args.week:
        filtered = [t for t in tasks if t["kw"] == args.week]
        seen = set()
        unique_tasks = []
        for t in filtered:
            key = (t["subject_raw"], t["teacher"], t["description"][:40])
            if key not in seen:
                seen.add(key)
                unique_tasks.append(t)
        tasks = unique_tasks
        print(f"[+] Aufgaben für Dalton-Woche {args.week} (KW {args.week}): {len(tasks)} Aufgaben.")
    else:
        seen = set()
        unique_tasks = []
        for t in tasks:
            key = (t["kw"], t["subject_raw"], t["teacher"], t["description"][:40])
            if key not in seen:
                seen.add(key)
                unique_tasks.append(t)
        tasks = unique_tasks

    output_path = os.path.join("/Users/andrej/.gemini/antigravity/scratch/daltonmate", args.output)
    with open(output_path, "w", encoding="utf-8") as f:
        json.dump(tasks, f, ensure_ascii=False, indent=2)

    print(f"[+] JSON-Export gespeichert in: {output_path}")

    print("\n" + "-" * 75)
    print(f"{'Fach':<12} | {'Dauer':<6} | {'Prio':<4} | {'Lehrkraft':<24} | {'Titel'}")
    print("-" * 75)
    for t in tasks[:15]:
        print(f"{t['subject']:<12} | {t['duration']}m    | {t['priority']:<4} | {t['teacher'][:22]:<24} | {t['title'][:35]}")
    if len(tasks) > 15:
        print(f"... und {len(tasks)-15} weitere Aufgaben.")
    print("-" * 75)

if __name__ == "__main__":
    main()
