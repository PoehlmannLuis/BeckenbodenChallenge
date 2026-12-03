# 30-Tage Beckenboden Challenge

Installierbare PWA (Progressive Web App) für Android & iOS mit dem
30-Tage-Trainingsplan zur postpartalen Rehabilitation: jeden Tag eine
Einheit à 5–10 Minuten in 4 Progressionsphasen.

## Lokal starten

```bash
python3 -m http.server 8000
# dann http://localhost:8000 öffnen
```

## Deployment

GitHub Pages via GitHub Actions (`.github/workflows/deploy-pages.yml`),
aktiviert unter Settings → Pages → Source: "GitHub Actions".

## Struktur

- `index.html` – App-Shell (Heute-Ansicht, Tagesdetail, Abschluss-Ansicht)
- `js/challenge.js` – kompletter 30-Tage-Plan als Datenmodell (Phase, Position, Ausführung, Atemführung, Laut, Wiederholungen)
- `js/app.js` – Challenge-Logik: Tag = Kalendertag seit Startdatum (localStorage), Fortschritt in localStorage
- `assets/exercises/*.svg` – Positions-Visualisierungen (liegen, sitz, vierfuss, stehen, hocke, seitstuetz, bauchlage, tabletop, bruecke)
- `manifest.webmanifest` + `icons/` – installierbar als PWA
- `sw.js` – Service Worker (Offline-Modus)
