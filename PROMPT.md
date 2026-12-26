# Projektauftrag für Glutwacht

## Spielidee und Umsetzung

7. One knight against a volcano

Build me a 3D browser game where one small knight fights a giant made of burning rock.
What I do: I walk around him, I roll away, I hit. If I hold my shield up in the right moment, he loses his balance.
The moment: he swings a whip of lava, I roll under it, and my sword cuts a white line through the dark.
The giant: ten times my size, black rock with fire in the cracks. He gets brighter before he hits, so I can learn his moves. Give him four different attacks.
The light: only two colours. My sword is cold blue, everything else is hot orange. It is night and a volcano burns far behind him.
The feeling of a hit: the game stops for a blink, sparks fly, the camera shakes, the sound is deep.
The goal: hit him until his heart opens, then one last hit. After half of the fight he gets faster.

How to build it:
- Make one page, index.html, in this folder. Use three.js from a CDN. Build every model, picture and sound in code. Nothing to download, nothing to pay for.
- Light comes first, and it fits the weather and the time of day: soft shadows, a real sky that also lights the world, fog that gets thicker far away, film colours and a little glow.
- Nothing may look like clean plastic. Every surface gets small bumps, dirt and a change of colour. No boxes and balls as bodies: round shapes that grow into each other, with joints that move.
- The camera follows softly, gets wider with speed and shakes for a moment on a hit.
- Sound from code: the thing we ride or hold, the wind, every hit.
- It starts with one click and shows the keys for a few seconds. It works with a keyboard and a mouse, and with a finger on a phone.
- 60 pictures a second on a normal laptop. Draw grass, trees and stones as instances, and lower the resolution if it gets slow.
- Now play it yourself. Open it in a hidden Chrome window, press the keys, take 12 screenshots from start to end, two of them exactly in the moment I described, and look at them. Name the three ugliest things and fix them. Do this three times.
- At the end tell me how to start the game and what is still weak.

## Ergänzender Grafikauftrag

17. Make my game look good

Make my browser game look much better. The game is in this folder.
What must stay: how it plays, the keys, the speed, the levels and all rules. Do not make the world bigger and do not add new modes.
First look: start the game, play it and take 12 screenshots. Write down the five things that make it look cheap, the worst first.
Then fix them in this order: light and shadows, the sky and the air far away, the surfaces, the colours of the picture, the camera. Small things like grass, dust and sparks come last.
Show me one picture from before and one from after, from the same place in the game.
If something would make the game slower than 60 pictures a second on a normal laptop, leave it out and tell me.

## Ergänzungen zum Einzelspiel

Veröffentliche das Spiel in einem eigenen öffentlichen Git-Repository mit GitHub Pages. Die gesamte Anwendung öffnet sich direkt als `index.html`. Behalte beim Verbessern der Grafik die ursprünglichen Regeln und Eingaben bei. Ergänze ausdrücklich den Online-Modus für zwei getrennte Geräte per Einladungslink.

Zwei Ritter kämpfen mit eigenen Klingen und Schilden gegen denselben Basaltriesen. Gelingt eine Parade, schlagen beide kräftiger zu. Auch ein einzelner Überlebender kann den Kampf beenden.

Prüfe vor eigener Physik, Gelände, Navigation oder Effekten geeignete Bibliotheken. Bewerte Jolt Physics, Godot, Terrain3D, Godot Voxel, Recast Navigation und Effekseer nach der konkreten Aufgabe und der Browserplattform. Nutze eine festgelegte Three.js-Fassung vom CDN und bette sie beim Bau mit der Lizenz ein. Die Entscheidung und ihre Kosten stehen im [Bauplan](docs/ARCHITEKTUR.md).

## Erkenntnisse aus den Proben

Die Peitsche folgt einer Catmull-Rom-Kurve in Three.js. Die Trefferprüfung nutzt den Zeitpunkt des Schlages, Winkel und Entfernung. Ein Kollisionstreffer an einem einzelnen glühenden Partikel würde das angekündigte Ausweichfenster verändern.

- Kopf und Hörner lagen außerhalb des Bilds. Die Kamera hält jetzt mehr Abstand und richtet sich auf die Körpermitte aus.
- Die Risse überstrahlten die Platten. Schmalere Leuchtbahnen lassen dunkles Gestein zwischen ihnen stehen.
- Der Vulkan verschwand hinter dem Riesen. Ein höherer Kegel steht nun seitlich im Dunst.
- Die orange Fläche am Boden schluckte das Schwertlicht. Schwächere Nahlichter trennen die beiden Farben.
- Beim Einknicken verdeckte der Körper das Herz. Eine flachere Neigung hält die letzte Trefferfläche frei.

**Sichtung 1**

- Treffer zeigten das Herz zu früh. Sein Leuchten erscheint erst beim Öffnen.
- Die Peitsche verdeckte den Ritter. Die Spitze läuft schmaler aus.
- Die Tastenhilfe lag auf den Hörnern. Sie steht am großen Bildschirm unten links.

**Sichtung 2**

- Die Klingenspur verlor sich hinter der Peitsche. Der weiße Kern ist breiter und folgt der Rolle tiefer.
- Die Steine am Rand waren schwarz ausgeschnitten. Sie nehmen jetzt die Glut aus benachbarten Rissen auf.
- Die Peitsche wirkte wie ein glatter Schlauch. Sie pulsiert in ungleichen Abständen und läuft etwas höher über der Rolle.

**Sichtung 3**

- Das offene Herz schwebte ohne Fassung. Sechs aufgebrochene Segmente rahmen es ein.
- Die Feuerspalten standen gleich hoch. Höhe und Neigung wechseln nun leicht.
- Nach dem letzten Schlag brannte der Riese weiter. Mit dem Zusammenbruch erlöschen die Risse.

## Erneute Abnahme

Der Test spielt eine vollständige Runde mit allen vier Angriffen, öffnet das Herz und setzt den letzten Hieb. Ein eigener Versuch prüft die zeitlich abgepasste Parade, ausbleibenden Schaden und die Niederlage ohne weitere Eingabe. Der Ritter rollt unter der Lavapeitsche hindurch und zieht die kalte Klinge durch den Schlag. Prüfe den Vergleich bei identischer Eingabefolge. Miss die Bildrate mit laufender Uhr. Prüfe Start und Steuerung bei 320 Pixeln Breite, Hoch- und Querformat. Spiele zu zweit bis zur Wertung, trenne den Datenkanal und prüfe Wiederaufnahme und Revanche. Protokolliere, was wirklich auf Geräten und was in Browserprozessen geprüft wurde.

Die Kamera hält den Gegner im Blick und folgt der Kreisbahn des Ritters. Treffer werden über Entfernungen und Zeitfenster ausgewertet. Das Bild leuchtet bei Treffern kurz auf.

## Grafik und Steuerung · 26. Dezember 2026

Weiche den Attacken des Basaltriesen aus. Nutze den Schild und finde eine Lücke für deinen Hieb. Erhalte Regeln, Spielstände und vorhandene Spielarten. Nutze die bestehende Darstellung und Eingabesteuerung. Zeige die nächste Aktion vor dem Auslösen und gib nach der Eingabe eine sichtbare Rückmeldung. Bewahre das Solospiel ohne Netz und den zweiten Platz per Einladungslink.

### Bedienung

WASD – Gehen · J / Klick – Hieb · Leertaste – Rolle · K halten – Schild heben

Links steuern. Mit „Hieb“ zuschlagen, mit „Rolle“ ausweichen oder „Schild“ halten.

### Was sich im Spiel gezeigt hat

Ein gehaltener Schild ist eine andere Eingabe als eine kurze Rolle. Der Hilfetext benennt beides und die gedrückte Taste zeigt an, wie lange der Schutz angefordert ist.

Das Licht auf der Rüstung ist heller und neutraler. Violetter Dunst trennt den Hintergrund von den orangefarbenen Schlägen und Rissen im Boden.

### Wiederholbare Prüfung

Prüfe das Querformat auch mit eingeblendeter Safari-Leiste. Bei 852 × 283 Pixeln bleiben links und rechts je 59 Pixel und unten 20 Pixel für den Geräterand frei. Kontrolliere die Bildschirme in beiden Drehrichtungen.

Drehe das Gerät nach dem Start. Prüfe, dass der Spielhinweis und im Duell die Anzeige für den zweiten Platz die Steuerung frei lassen. Der Hinweis beginnt auf dem breiten Touchbildschirm rechts vom Steuerknüppel. Das verhindert, dass die erste Anweisung auf dem iPad verdeckt wird.

Im Licht des Lavahiebs den Schild halten und wieder lösen. Eine Rolle und einen einzelnen Hieb ausführen, anschließend die Pause prüfen.

Mit eingerichteter Testumgebung laufen `npm test`, `npm run test:browser`, `npm run test:online`. Für die letzte Prüfung brauchen die beiden Browser eine Netzverbindung. Die [Architektur](docs/ARCHITEKTUR.md) nennt die verwendeten Bausteine und die Grenzen der Prüfung.

### Bildvergleich

Bild 5 von 12, Spielschritt 130 im selben Ablauf. [Spielszene als GIF ansehen](bilder/spiel.gif).

| Vorher | Nachher |
| --- | --- |
| ![Glutwacht vor der Änderung](bilder/steuerung-vorher.jpg) | ![Glutwacht nach der Änderung](bilder/steuerung-nachher.jpg) |
