# Beckenboden Challenge

Installierbare PWA (Progressive Web App) für Android & iOS: jeden Tag ein neuer
Tagesplan mit 3–5 Übungen (ca. 15–25 Minuten), visualisiert per SVG-Grafik.

## Lokal starten

```bash
python3 -m http.server 8000
# dann http://localhost:8000 öffnen
```

## Deployment

Statische App – geeignet für GitHub Pages oder Cloudflare Pages (Root-Verzeichnis deployen).

## Struktur

- `index.html` – App-Shell
- `manifest.webmanifest` + `icons/` – installierbar als PWA
- `sw.js` – Service Worker (Offline-Modus)
- `js/exercises.js` – Übungsdatenbank (aktuell 5 Demo-Übungen, später erweiterbar)
- `js/plan.js` – Tagesplan-Logik (deterministisch pro Datum) + Fortschritt in localStorage
- `assets/exercises/*.svg` – Vektor-Visualisierungen der Übungen

## Nächste Schritte

- Trainingspläne/Übungen als Datenquelle (JSON) statt hartkodiert
- Übungs-Timer mit Wiederholungs-Zähler und Pausen
- Animation der SVG-Figuren während der Übung
