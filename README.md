# Memory

Ein einfaches Memory-Spiel mit sechs Fruchtpaaren. Gib einen Namen ein und starte das Spiel. Decke jeweils zwei Karten auf: gefundene Paare bleiben offen, nicht passende Karten drehen sich nach einer Sekunde zurück. Der Rundenzähler zählt die Versuche, jeweils bestehend aus zwei aufgedeckten Karten. Mit „Back to start“ kannst du neu beginnen.

## Spielen

[Memory-Spiel auf GitHub Pages öffnen](https://vincentmoegele.github.io/fruit_pairs_game/)

## Aufbau

- `index.html` enthält die Spielfläche, Eingabefeld und Bedienelemente.
- `style.css` gestaltet die Karten und ordnet sie in einem responsiven Raster an.
- `script.js` mischt und erstellt die Karten, verarbeitet Klicks, prüft Paare und verwaltet Spielzüge und Zurücksetzen.
- `img/` enthält die Fruchtbilder und die Kartenrückseite.

## Umsetzung

Die sechs Fruchtmotive werden jeweils zweimal zufällig auf zwölf Karten verteilt. `gameState` hält die Kartenwerte, die abgeschlossenen Spielzüge, die erste ausgewählte Karte sowie Sperr- und Timerzustand.

## Funktionen in `script.js`

- `getRandomInteger(minimum, maximum)` gibt eine zufällige ganze Zahl zwischen den angegebenen Grenzen zurück. Sie wird beim Mischen der Kartenwerte verwendet.
- `countOccurrences(values, searchedValue)` zählt, wie oft ein bestimmter Kartenwert bereits im Array vorkommt. So wird verhindert, dass ein Motiv mehr als zweimal auf dem Spielfeld erscheint.
- `createBoardValues()` erstellt die zwölf Kartenwerte. Für jedes der sechs Motive werden genau zwei Karten angelegt und zufällig angeordnet.
- `createCard(cardPosition)` erzeugt ein verdecktes Bild-Element für eine Kartenposition und verbindet es mit dem Klick-Handler.
- `handleCardClick(cardImage, cardPosition)` verarbeitet einen Kartenklick. Beim ersten Klick merkt sich die Funktion die Karte. Beim zweiten Klick speichert sie den Spielzug und vergleicht die Motive. Ein gefundenes Paar bleibt offen; bei einem falschen Paar wird das Spielfeld kurz gesperrt und beide Karten werden nach einer Sekunde wieder verdeckt.
- `renderBoard()` startet ein neues Spiel: Es zeigt den Spielernamen und Rundenzähler, setzt den Spielzustand zurück, mischt die Karten und baut das Spielfeld auf.
- `reset()` beendet das laufende Spiel, bricht einen eventuell aktiven Timer ab, leert den Spielzustand und zeigt wieder die Startansicht.

Zum Spielen `index.html` im Browser öffnen.
