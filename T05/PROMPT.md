Ich habe eine Karte in JavaScript gebaut. In T04 steht alles in einer Datei (script.js).
In T05 ist der Code jetzt in Module aufgeteilt: Es gibt karte.js und Module mit export,
z. B. das Modul, in dem lonZuX und latZuY stehen.

Meine Aufgabe: Ich soll meine eigenen Erweiterungen aus T04 nach T05 holen.
Die Regel ist:
- Eine Funktion, die nur rechnet (ohne Slider, ohne DOM), kommt in ein Modul mit export,
  und karte.js importiert sie.
- Eine Funktion, die einen Slider liest oder ins DOM schreibt, kommt in karte.js.

Meine Erweiterungen aus T04 waren laut README:
- Kreisfläche passt zur Einwohnerzahl
- Breite-Slider
- Zoom auf Rom, Rom bleibt an seiner Stelle (mit AUSSCHNITT und ZOOMPUNKT)

Hier ist meine T04/script.js:
[HIER T04/script.js EINFÜGEN]

Hier ist meine T05/karte.js:
[HIER T05/karte.js EINFÜGEN]

Hier ist das T05-Modul mit lonZuX und latZuY:
[HIER MODUL-DATEI EINFÜGEN]

Bitte:
1. Sag mir, welche Funktionen aus T04 von mir sind und in T05 noch fehlen.
2. Sag mir bei jeder Funktion, ob sie ins Modul oder in karte.js gehört, und erklär kurz warum.
3. Wenn eine Funktion beides macht (rechnen UND Slider/DOM), zeig mir, wie ich sie aufteile.
4. Zeig mir, welche import- und export-Zeilen ich ergänzen muss.
Erklär es einfach, Schritt für Schritt. 