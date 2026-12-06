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

Änderungen an `main` werden nach erfolgreicher Validierung automatisch auf
[GitHub Pages](https://poehlmannluis.github.io/BeckenbodenChallenge/) veröffentlicht.
Pull Requests mit Ziel `main` durchlaufen dieselben Prüfungen. Die
[Workflow-Läufe](https://github.com/PoehlmannLuis/BeckenbodenChallenge/actions/workflows/deploy-pages.yml)
zeigen den Status. Unter **Settings → Pages → Source** ist **GitHub Actions** ausgewählt.

Jede Veröffentlichung erhält einen eigenen Offline-Cache anhand des Git-Commits.
Lokal lassen sich die Dateiverweise mit `python3 .github/scripts/check-pages.py` prüfen.

## Struktur

- `index.html` – App-Shell (Heute-Ansicht, Tagesdetail, Abschluss-Ansicht)
- `js/challenge.js` – kompletter 30-Tage-Plan als Datenmodell (Phase, Position, Ausführung, Atemführung, Laut, Wiederholungen)
- `js/app.js` – Challenge-Logik: Tag = Kalendertag seit Startdatum (localStorage), Fortschritt in localStorage
- `assets/exercises/*.svg` – Positions-Visualisierungen (liegen, sitz, vierfuss, stehen, hocke, seitstuetz, bauchlage, tabletop, bruecke)
- `manifest.webmanifest` + `icons/` – installierbar als PWA
- `sw.js` – Service Worker (Offline-Modus)
