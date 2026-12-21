# SPEC – Stadtszene mit Winterabend

## Ausgangslage

Die Szene besteht aus einer Litfaßsäule in einem leeren Raum. Ziel ist, sie als Teil einer kleinen Stadtszene einzuordnen, ohne dass sie überfüllt wirkt.

## Stimmung

- Ruhiger Winterabend kurz vor Weihnachten.
- **Gedämpfte, cremige Farbwelt** passend zu den Postern.
- Die Säule bleibt der **hellste und detailreichste Punkt** der Szene.
- Warmes Licht (Laternen, Lichterkette) vor ansonsten gedämpfter Umgebung.
- Lieber zu leer als zu voll.

## Elemente

- **Boden**: Gehsteig mit leicht erhöhter Bordsteinkante, dahinter Asphaltstraße mit gestrichelter Mittellinie. Die Säule steht am Rand des Gehsteigs.
- **Kulisse**: schlichte Hausfassaden als Silhouetten im Hintergrund (wenig Detail), zwei Straßenlaternen, Bank, Mülleimer.
- **Tannenbaum** am Gehsteig, geschmückt mit Kugeln und warmer Lichterkette.
- **Schnee**, per Shader:
  - Fallende Flocken: Partikel im Vertex-Shader, große weiße weiche Flocken, leicht unterschiedliche Größe und Fallgeschwindigkeit (Tiefenwirkung), langsame schwankende Bewegung, nur wenig Seitendrift, sanftes Ausblenden am Boden. Einige hundert bis wenige tausend Partikel.
  - Schneedecke: Fragment-Shader, der auf allen nach oben zeigenden Flächen (Boden, Bank, Dächer) Weiß aufträgt (Normalen-basiert).
  - Charakter: **sanft und ruhig**, kein Sturm.
- **Fußgänger**: zwei bis drei einfache, stilisierte Figuren, die langsam am Gehsteig entlanglaufen; eine bleibt kurz stehen und betrachtet ein Poster.
- **Atmosphäre**: leichter Dunst im Hintergrund, Feinschliff beim Licht.

## Nicht-Ziele

- Keine fotorealistischen Modelle, kein dichtes Stadtgewimmel.
- Kein Wind-/Schneesturm-Effekt.

## Checkliste (Reihenfolge der Umsetzung)

- [ ] 1. Boden: Gehsteig, Bordstein, Straße mit Mittellinie, Säule an neuem Platz
- [ ] 2. Kulisse: Hausfassaden, Laternen, Bank, Mülleimer
- [ ] 3. Tannenbaum mit Kugeln und Lichterkette, warmes Licht
- [ ] 4a. Schnee: fallende Flocken (Vertex-Shader)
- [ ] 4b. Schnee: Schneedecke auf nach oben zeigenden Flächen (Fragment-Shader)
- [ ] 5. Fußgänger inkl. Stehenbleiben am Poster
- [ ] 6. Atmosphäre: Dunst, Lichtfeinschliff, Performance-Check (vor allem mobil)

## Offene Fragen

- Soll die Kamera/Intro-Animation an die größere Szene angepasst werden?
- Sollen Orbit-Controls begrenzt werden, damit man nicht hinter die Kulisse schaut?
