# Glutwacht

[**Spielen**](https://godmodeai2025.github.io/glutwacht/)

[**Spielszene als GIF** · 3,0 s](bilder/spiel.gif) · [Vorher und nachher](PROMPT.md#bildvergleich) · [Steuerung](PROMPT.md#bedienung) · [Architektur](docs/ARCHITEKTUR.md)

Ein Ritter tritt gegen den Basaltriesen an. Vor der Lavapeitsche, dem Faustschlag, der Trittwelle und den Feuerspalten glühen seine Risse heller. Unter halber Stärke greift er schneller an. Ist sein Panzer gebrochen, entscheidet ein letzter Treffer aufs Herz.

## Start und Steuerung

„Antreten“ anklicken oder die Eingabetaste drücken. Für das Spiel genügen die Datei `index.html` und ein Browser mit WebGL 2. Three.js 0.180.0 ist eingebettet. Alleine kannst du auch ohne Netz spielen. Modelle, Texturen und Ton entstehen im Browser.

- WASD oder Pfeiltasten zum Kreisen, Näherkommen und Zurückweichen. Schläge treffen nur in der Nähe der Füße.
- J oder Maustaste für den Hieb. Mit Leertaste rollen, auch unter der Peitsche. Schon während der Rolle kannst du den nächsten Hieb ansetzen.
- K oder F zum Blocken. Hebe den Schild innerhalb der letzten Drittelsekunde vor dem Treffer, um den Gegner aus dem Gleichgewicht zu bringen. In dieser Zeit zählt ein Treffer doppelt.
- Auf dem Handy links steuern und rechts Hieb, Rolle oder Schild wählen.
- Im Einzelspiel mit P oder Escape pausieren oder weiterspielen.
- Der Lautsprecher schaltet den Ton um.

## Online zu zweit

Zwei Ritter kämpfen mit eigenen Klingen und Schilden gegen denselben Basaltriesen. Gelingt eine Parade, schlagen beide kräftiger zu. Auch ein einzelner Überlebender kann den Kampf beenden.

1. Auf der Startseite „Online zu zweit“ wählen. „Raum erstellen“ anklicken und den Link an eine Person schicken. Den Tab geöffnet lassen.
2. Link auf dem zweiten Gerät öffnen und „Beitreten“ wählen. Sobald beide da sind, startet die erste Person die Runde.
3. Die Online-Anzeige öffnet die gemeinsame Pause. Nach einer kurzen Unterbrechung auf „Fortsetzen“ drücken. Für eine Revanche stimmen beide zu.

Die Leitung berechnet den gemeinsamen Spielstand. Die zweite Seite übermittelt ihre Eingaben. Das Spiel prüft Form, Werte und Rundenkennung der empfangenen Nachrichten. Die Reaktionszeit auf dem zweiten Gerät hängt von der Verbindung ab.

Den Link privat behandeln. Er öffnet den freien Platz. Für den Verbindungsaufbau werden PeerJS Cloud und Google STUN verwendet. Beim direkten Spielen kann die andere Person deine IP-Adresse sehen. Bei gesperrten Verbindungen hilft gegebenenfalls ein eigener TURN-Server. Einstellungen dafür bleiben im Tab. Wird der Tab mit dem Spielstand geschlossen, ist die Runde beendet. [Technik und Datenschutz](docs/ARCHITEKTUR.md)

Die Einstellung für den Ton bleibt lokal im Browser.

## Bildvergleich

Der Ritter rollt unter der Lavapeitsche hindurch und zieht die kalte Klinge durch den Schlag. Beide Aufnahmen zeigen denselben Spielschritt 118 bei gleicher Eingabe und 1152 × 648 Pixeln.

| Vorher | Nachher |
| --- | --- |
| [![Erste Fassung](bilder/vorher.jpg)](bilder/vorher.jpg) | [![Geprüfte Fassung](bilder/nachher.jpg)](bilder/nachher.jpg) |

### Erster Durchgang

1. Kopf und Hörner lagen außerhalb des Bilds. Die Kamera hält jetzt mehr Abstand und richtet sich auf die Körpermitte aus.
2. Die Risse überstrahlten die Platten. Schmalere Leuchtbahnen lassen dunkles Gestein zwischen ihnen stehen.
3. Der Vulkan verschwand hinter dem Riesen. Ein höherer Kegel steht nun seitlich im Dunst.
4. Die orange Fläche am Boden schluckte das Schwertlicht. Schwächere Nahlichter trennen die beiden Farben.
5. Beim Einknicken verdeckte der Körper das Herz. Eine flachere Neigung hält die letzte Trefferfläche frei.

### Drei weitere Durchgänge

**Runde 1**

- Treffer zeigten das Herz zu früh. Sein Leuchten erscheint erst beim Öffnen.
- Die Peitsche verdeckte den Ritter. Die Spitze läuft schmaler aus.
- Die Tastenhilfe lag auf den Hörnern. Sie steht am großen Bildschirm unten links.

**Runde 2**

- Die Klingenspur verlor sich hinter der Peitsche. Der weiße Kern ist breiter und folgt der Rolle tiefer.
- Die Steine am Rand waren schwarz ausgeschnitten. Sie nehmen jetzt die Glut aus benachbarten Rissen auf.
- Die Peitsche wirkte wie ein glatter Schlauch. Sie pulsiert in ungleichen Abständen und läuft etwas höher über der Rolle.

**Runde 3**

- Das offene Herz schwebte ohne Fassung. Sechs aufgebrochene Segmente rahmen es ein.
- Die Feuerspalten standen gleich hoch. Höhe und Neigung wechseln nun leicht.
- Nach dem letzten Schlag brannte der Riese weiter. Mit dem Zusammenbruch erlöschen die Risse.

## Prüfung und Grenzen

Der Test spielt eine vollständige Runde mit allen vier Angriffen, öffnet das Herz und setzt den letzten Hieb. Ein eigener Versuch prüft die zeitlich abgepasste Parade, ausbleibenden Schaden und die Niederlage ohne weitere Eingabe. Für die erste Sichtung, die drei Verbesserungsrunden und die Schlusskontrolle entstanden je zwölf Bilder in Chrome, davon jeweils mindestens zwei im beschriebenen Moment. Die Bildfolge lässt sich mit Node.js, Playwright und installiertem Google Chrome erneut erzeugen. Der Test steuert den Animationstakt und verwendet die Eingaben des Spiels.

```sh
npm ci --ignore-scripts
node test.cjs glutwacht-bilder
```

Bei normalem Browser-Takt ergab die kurze Messung in Chrome auf einem Mac mit M5 Max 60 Bilder pro Sekunde bei 1440 × 810 Renderpixeln. 95 Prozent der Zeitabstände lagen bei höchstens 16,7 ms. Die Leistung auf anderen Geräten kann abweichen. Schmale Bildschirme und Touch wurden in Chrome emuliert. Funken verwenden einen begrenzten Satz Punkte. Die Lava entsteht aus berechneten Bruchlinien und beweglichen Leuchtflächen.

Die Kamera hält den Gegner im Blick und folgt der Kreisbahn des Ritters. Treffer werden über Entfernungen und Zeitfenster ausgewertet. Das Bild leuchtet bei Treffern kurz auf.

## Nachbauen und prüfen

Für die Entwicklung braucht es Node.js, npm und Google Chrome. Firefox und WebKit werden für die zusätzliche Browserprüfung über Playwright installiert.

```sh
npm ci --ignore-scripts
npm run build
npm run check
npm test
npx playwright install firefox webkit
npm run test:browser
npm run test:online
```

Die Browserprüfung startet die Datei und eine lokale Website jeweils in Chrome, Firefox und WebKit. Sie kontrolliert in Chrome zusätzlich ausgewählte Hinweise zur Barrierefreiheit mit axe-core. Die Online-Prüfung benötigt Internet. Zwei getrennte Chrome-Prozesse öffnen einen echten Raum, unterbrechen die Verbindung und prüfen Fortsetzen, Ergebnis, Revanche und Verlassen. Das ist keine Prüfung an zwei physischen Geräten in verschiedenen Netzen.

[Projektauftrag und Erkenntnisse](PROMPT.md) · [Architektur](docs/ARCHITEKTUR.md)
