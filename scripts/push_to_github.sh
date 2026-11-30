#!/usr/bin/env bash
# DaltonMate - GitHub Export Helper Script
# Verwendung: ./push_to_github.sh <DEINE_GITHUB_REPO_URL>
# Beispiel: ./push_to_github.sh https://github.com/meinuser/daltonmate.git

set -e

if [ -z "$1" ]; then
  echo "Fehler: Bitte gib deine GitHub Repository URL an."
  echo "Beispiel: ./push_to_github.sh https://github.com/meinuser/daltonmate.git"
  exit 1
fi

REPO_URL="$1"

echo "==> Verknüpfe lokales Repository mit: $REPO_URL"
git remote remove origin 2>/dev/null || true
git remote add origin "$REPO_URL"

echo "==> Setze Branch auf main"
git branch -M main

echo "==> Pushe Änderungen zu GitHub..."
git push -u origin main

echo ""
echo "Erfolgreich! Dein DaltonMate-Projekt ist jetzt auf GitHub online."
