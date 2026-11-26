# Entscheidungen

1. Wohin habe ich meine Erweiterungen aus T4 gelegt, und warum?

Ich habe zwei Funktionen aus T4 geholt: imAusschnitt und einwohnerZuRadius. Beide sind in ein Modul gekommen und nicht in karte.js, weil sie nur etwas ausrechnen. Sie lesen keinen Slider und ändern nichts auf der Seite.

imAusschnitt habe ich in projektion.js gelegt, weil dort schon die anderen Funktionen zum Ausschnitt stehen. Die Funktion bekommt den Ausschnitt jetzt mitgegeben, weil es im Modul keinen festen Ausschnitt gibt. Für einwohnerZuRadius habe ich eine neue Datei kreise.js gemacht, weil die Kreisgröße nichts mit der Projektion zu tun hat. In karte.js importiere ich dann beide Funktionen.

2. Warum stehen lonZuX und latZuY nicht mehr in karte.js?

lonZuX und latZuY rechnen nur aus, wo ein Ort auf der Karte liegt. Dafür brauchen sie keinen Slider und nichts von der Seite. In karte.js steht nur das, was man sieht und bedient, also die Slider, die Karte und die Liste. So ist karte.js übersichtlicher, und man kann die Rechenfunktionen auch woanders benutzen oder alleine testen. Deshalb bekommen sie den Ausschnitt jetzt mitgegeben und benutzen keine Konstante aus karte.js mehr. Das ist auch praktisch für Nuxt, weil man die Module einfach mitnehmen kann.

3. Was ist mir unklar geblieben?

Ich musste erstmal überlegen was überhaupt genau mit Erweiterungen aus T04 gemeint ist. Außerdem war ich mir nicht sicher, ob ich das jetzt mit meinen Städten machen soll oder mit den Vorgegebenen. Deshalb war ich auch verwirrt, ob das mit Erweiterungen gemeint ist. 