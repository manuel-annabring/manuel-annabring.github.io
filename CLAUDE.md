# CLAUDE.md – Arbeitsweise & Projektkontext

3D-Portfolio von Manuel Annabring: eine Litfaßsäule mit Postern (Three.js via React Three Fiber). Deployt per GitHub Pages (CI-Workflow im Repo).

## Arbeitsweise

- **Claude schreibt den Code**, Manuel liest mit, versteht und entscheidet. (Frühere Commits hat Manuel selbst geschrieben; ab jetzt gilt dieser Modus.)
- **Kleine Iterationen**: pro Schritt aus `SPEC.md` ein Feature, klein genug, dass Diff und Szene in wenigen Minuten geprüft werden können.
- **Pro Iteration**:
  1. Schritt aus der Checkliste in `SPEC.md` nehmen.
  2. Code schreiben und auf dem Arbeitsbranch committen.
  3. Kurz erklären, was der Code macht und warum (Dateien, zentrale Ideen, besonders bei Shadern).
  4. Screenshot der Szene liefern, wenn kein lokaler Browser verfügbar ist.
  5. Auf Manuels Feedback warten, dann anpassen oder den Schritt in `SPEC.md` abhaken.
- Nicht mehrere Checklistenpunkte auf einmal umsetzen. Keine ungefragten Refactorings.
- Commits auf Deutsch oder Englisch im Stil der Historie (`feat:`, `perf:`, `ci:`). Kein PR ohne ausdrückliche Bitte.

## Tech-Stack

- Vite, React 19, `@react-three/fiber`, `@react-three/drei`, `three`, `leva` (Debug-Regler)
- ESLint (`npm run lint`), Build mit `npm run build`, Dev-Server mit `npm run dev`

## Projektaufbau (`src/`)

- `App.jsx`, `Experience.jsx`, `main.jsx`: Einstieg und Canvas
- `column/`: die Litfaßsäule (Körper, Kappe, Sockel, Config, Hook)
- `content/`: Poster (Bild- und Textposter, Daten in `posters.js`, Layout in `posterConfig.js`) und barrierefreie Links
- `scene/`: Licht, Schatten, Kamera-Intro, Controls, Layout, `sceneConfig.js`
- `public/`: Poster als WebP, Font (Archivo Black), HDR-Umgebung, Papier-Textur

## Konventionen

- Eine Komponente pro Datei, Konfigurationswerte in `*Config.js` statt hartcodiert.
- Neue Szenenteile als eigener Ordner unter `src/` (z. B. `src/street/`, `src/snow/`), analog zu `column/`.
- Shader als eigene Dateien/Module, mit kurzen Kommentaren, was jede Uniform und jeder Schritt tut.
- Assets: Bilder als WebP, klein halten. Performance auf dem Handy zählt.
- Zugänglichkeit der Links (`AccessibleLinks`) nicht verschlechtern.
- Vor jedem Commit: `npm run lint`; vor größeren Schritten zusätzlich `npm run build`.
- `package-lock.json` nicht durch `npm install` im Container verändern und committen (ältere npm-Versionen entfernen `libc`-Einträge). Bei ungewollter Änderung zurücksetzen.
