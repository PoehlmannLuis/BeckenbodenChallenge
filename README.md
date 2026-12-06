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
- `assets/illustrations/*.webp` – generierte Positionsbilder
- `assets/loops/*.mp4` – kurze animierte Bewegungsvorschauen
- `manifest.webmanifest` + `icons/` – installierbar als PWA
- `sw.js` – Service Worker (Offline-Modus)

## Gesprochene Anleitung

Die deutschen Anleitungen und kurzen Ansagen in `assets/audio/` wurden mit
[Supertonic 3](https://huggingface.co/supertone-oss-archive/supertonic-3) und dessen
weiblicher Stimme F5 erzeugt. Die App speichert die MP3-Dateien für den Offline-Modus.
Die gesprochenen Texte stehen in `.github/scripts/narration-text.cjs`. Die Anleitung
folgt der Reihenfolge Ausgangsposition, Bewegung und Wiederholungen. Zwischen den
Sinnabschnitten setzt der Renderer kurze Pausen.

Aufnahmen benötigen Node.js, FFmpeg und das Python-Paket `supertonic==1.3.1`.
Ein einzelnes Beispiel lässt sich mit
`python .github/scripts/render-narration.py --track tag-3` neu erzeugen.
Bei bereits vorhandenen Modellgewichten kann `--model-dir` verwendet werden.

## Übungsillustrationen und Bewegungsloops

Die App verwendet eigene, generierte Positionsbilder nach Bewegungsvorlagen und selbst erstellte stumme MP4-Schleifen. Im
Vorbereitungsbildschirm lassen sich die Schleifen bei ausgewählten Übungen
einzeln abspielen. Die Standbilder und Videos sind für den Offline-Modus verfügbar.
Die Videos erklären den Bewegungsverlauf. Wiederholungen und Haltezeiten stehen
weiter in der jeweiligen Übungsanleitung.

| Grundform | Referenz |
| --- | --- |
| Sitz, Rückenlage und aufgestellte Füße | [Royal United Hospitals Bath – Pelvic floor exercises](https://ruh.nhs.uk/patients/patient_information/Pelvic_floor_exercises.pdf#page=1) |
| Beckenbewegung, Schulterbrücke, Katze-Kuh, diagonaler Vierfüßlerstand und Knieheben | [Royal Berkshire NHS – Core exercise programme](https://www.royalberkshire.nhs.uk/media/qfljlxzd/physio-core-exercise-programme-matplusgynae.pdf) |
| Käfer-Lage, Fersenkontakt und Arm-Bein-Streckung | [University Hospitals Plymouth – Back Rehabilitation Programme](https://www.plymouthhospitals.nhs.uk/display-pil/pil-back-rehabilitation-programme-3972/) |
| Seitstütz und Beinheben | [Royal United Hospitals Bath – Lateral hip pain, S. 16](https://www.ruh.nhs.uk/patients/services/physiotherapy/documents/PHY067_Lateral_hip_pain.pdf#page=16) |
| Kniebeuge und Ausfallschritt | [Cambridge University Hospitals – Early knee exercises](https://www.cuh.nhs.uk/our-services/physiotherapy-outpatients/outpatient-physio-resources/resources/knee/early-knee-exercises/) |
| Schwimmer | [Leicestershire Partnership NHS – Physio-based Pilates, S. 13](https://www.leicspart.nhs.uk/wp-content/uploads/2024/08/608-Physio-based-pilates.pdf#page=13) |
| Heben und Tragen | [West Midlands Ambulance Service – Manual handling techniques](https://wellbeing.wmas.nhs.uk/wp-content/uploads/2022/06/Best-Practice-Manual-Handling-Tips.pdf#page=1) |
| Happy Baby | [Royal United Hospitals Bath – Relaxing the Pelvic Floor, S. 2](https://www.ruh.nhs.uk/patients/services/physiotherapy/documents/PHY046_Relaxing_the_Pelvic_Floor.pdf#page=2) |
