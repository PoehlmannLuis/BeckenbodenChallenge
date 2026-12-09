# Beckenboden & Rumpf

Installierbare PWA mit 30 Einheiten in sechs Blöcken für das Training rund
ein Jahr nach der Geburt. Mit vier bis fünf Einheiten pro Woche dauert das
Programm etwa sechs bis acht Wochen. Beide Stufen sind auf etwa fünf bis zehn
Minuten pro Einheit ausgelegt. Technik verbindet Koordination mit ruhiger
Bewegung, Kraft wiederholt vertraute Übungen in mehreren Sätzen, und
Erholungstage kombinieren lockeres Gehen mit einem ruhigen Ausklang.
Einzelne Übungen lassen sich vor dem Start anpassen.

Die App berechnet die ungefähre Trainingsdauer aus dem gewählten Ablauf einschließlich
Aufwärmen, Positionswechseln und Pausen. Wiederholungen erfolgen im eigenen Tempo.
Satzpausen dauern bei Kraftübungen 60 Sekunden und bei Technikübungen 30 Sekunden.
Nach dem Countdown geht es automatisch weiter. Der Timer lässt sich anhalten
und eine Satzpause lässt sich direkt um 30 Sekunden verlängern.
Nach der Einheit lassen sich die bevorzugte Stufe
anpassen und Einheiten in der Übersicht zum Wiederholen merken.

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
- `js/challenge.js` – Übungsbibliothek, sechs Blöcke und Dosierung für beide Varianten
- `js/app.js` – Auswahl der Übungen, Trainingsablauf, Fortschritt und Wiederholungsliste
- Der neue Fortschritt hat einen eigenen Schlüssel in `localStorage`. Die Abschlüsse des bisherigen Plans werden separat angezeigt.
- `assets/illustrations/*.webp` – generierte Positionsbilder
- `assets/loops/*.mp4` – kurze animierte Bewegungsvorschauen
- `manifest.webmanifest` + `icons/` – installierbar als PWA
- `sw.js` – Service Worker (Offline-Modus)

## Gesprochene Anleitung

Die deutschen Anleitungen und kurzen Ansagen in `assets/audio/` wurden mit
[Supertonic 3](https://huggingface.co/supertone-oss-archive/supertonic-3) und dessen
weiblicher Stimme F5 erzeugt. Die App speichert die MP3-Dateien für den Offline-Modus.
Die Texte stehen in `.github/scripts/narration-text.cjs`. In der Vorbereitung
lassen sich die vollständigen Anleitungen optional anhören. Mit „Stimme und
Gong“ sagt die App unmittelbar vor jedem Satz die Wiederholungszahl oder Dauer
der gewählten Variante und den passenden Hinweis zur Beckenbodenansteuerung an.
Die Hinweise stehen auch bei der jeweiligen Übung im Ablauf und während des
Trainings. Sie benennen den Moment für sanftes Anspannen und bewusstes Loslassen
oder führen bei Atem- und Erholungsübungen durch das Entspannen. „Jetzt
beginnen“ gibt den Start frei. Bei Übungen mit Countdown läuft die Uhr erst
danach an. Die Ansage lässt sich überspringen, und die Satzpausen laufen
weiterhin automatisch ab.

Aufnahmen benötigen Node.js, FFmpeg und das Python-Paket `supertonic==1.3.1`.
Ein einzelnes Beispiel lässt sich mit
`python .github/scripts/render-narration.py --track uebung-sitFree` neu erzeugen.
Bei bereits vorhandenen Modellgewichten kann `--model-dir` verwendet werden.

## Übungsillustrationen und Bewegungsloops

Die App verwendet eigene, generierte Positionsbilder nach Bewegungsvorlagen.
Die stummen MP4-Schleifen zeigen für sechs Übungen jeweils mehrere einzeln
geprüfte Bewegungsphasen im gleichen Illustrationsstil. Kurze Texthinweise
benennen die Schritte. Die Videos lassen sich in der Vorbereitung einzeln
abspielen und stehen ebenso wie die Standbilder offline zur Verfügung.
Wiederholungen, Tempo und Haltezeiten richten sich nach der Übungsanleitung.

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

## Fachliche Grundlagen

Die Auswahl und Steigerung sind ein eigenständiges Trainingskonzept für die App.
Die [CSEP-Leitlinie](https://csepguidelines.ca/guidelines/postpartum/) beschreibt den
individuellen, beschwerdeorientierten Aufbau im ersten Jahr nach der Geburt.
Die [NICE-Leitlinie](https://www.nice.org.uk/guidance/ng210/chapter/recommendations)
beschreibt die Abklärung und Behandlung von Beckenbodenbeschwerden.
