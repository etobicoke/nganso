---
layout: ../../../layouts/WritingLayout.astro
title: "KI hat Code nicht schwer verständlich gemacht. Code war schon immer schwer."
description: "Entwickler sagen, von KI geschriebener Code sei schwer nachzuvollziehen. Sie haben recht. Aber die KI hat von unserem Code gelernt, und Code war schon immer schwer. Geändert hat sich, wie schnell er kommt."
date: 2026-12-13
dateLabel: "2026 · 12"
lang: de
slug: ai-code-quality
---

Fast jedes Entwicklungsteam, mit dem ich arbeite, beklagt dasselbe: Der Code, den die KI schreibt, ist schwer zu verstehen. Er läuft, die Tests bestehen. Drei Wochen später muss ihn jemand ändern und braucht einen ganzen Nachmittag, um herauszufinden, was er tut und warum.

Die Klage ist berechtigt. Solche Nachmittage hatte ich auch. Aber ich glaube, sie gibt dem Falschen die Schuld. Und wer dem Falschen die Schuld gibt, landet bei der falschen Lösung.

## Die KI hat von uns gelernt

Programmierassistenten haben das Programmieren gelernt, indem sie riesige Mengen Code gelesen haben, den Menschen geschrieben haben: öffentliche Projekte, Open-Source-Bibliotheken, Tutorials, Antworten aus Foren und das Nebenprojekt, das jemand vor Jahren aufgegeben hat.

Denken Sie an den Code, den Sie im Lauf Ihrer Karriere geerbt haben. Wie viel davon war leicht zu verstehen? Ich arbeite seit fast zwanzig Jahren in Banken, Telekommunikation und Medien. Meine ehrliche Antwort lautet: nicht viel. Der meiste Code entsteht unter Termindruck. Geschrieben von jemandem, der das Problem in dieser Woche verstanden hat. Für Leser, von denen er annahm, dass sie es auch verstehen. Die Kommentare beschreiben, was der Code vor zwei Überarbeitungen getan hat. Der clevere Teil ist nicht erklärt, weil er damals offensichtlich schien.

Davon hat die KI gelernt. Wenn sie eine Funktion schreibt, die funktioniert, aber schwer nachzuvollziehen ist, erfindet sie keine neue Art von schlechtem Code. Sie wiederholt die Art, die wir schon immer geschrieben haben. Nur schneller und in größeren Mengen. Und wenn Sie das überrascht, liegt es vielleicht daran, dass Sie meist Ihren eigenen Code lesen. Der wirkt auf den, der ihn geschrieben hat, immer klarer.

## Code ist schwer, weil das Problem schwer ist

Der zweite Punkt ist wichtiger. Code war schon immer schwer zu verstehen. Und das liegt nicht hauptsächlich daran, dass Programmierer schlampig sind.

Vor Jahrzehnten hat der Informatiker Fred Brooks Komplexität in zwei Arten geteilt. Ein Teil ist selbst verschuldet: umständliche Werkzeuge, schlechte Namen, Schichten, die niemand brauchte. Das nannte er akzidentelle Komplexität. Der Rest kommt aus dem Problem selbst. Das nannte er essenzielle Komplexität. Ein Zahlungssystem ist schwer zu lesen, weil Zahlungen schwer sind: Währungen, Wiederholungsversuche, Teilerstattungen, Betrugsregeln und die Meinung der Aufsichtsbehörde zu alldem. Ein Berechtigungssystem ist schwer zu lesen, weil „wer darf was sehen“ in jedem echten Unternehmen wirklich kompliziert ist.

Wenn eine KI den Code schreibt, ändert das nichts am essenziellen Teil. Die Geschäftsregeln sind genauso verworren, egal wer sie eintippt. Wenn überhaupt, ist KI gut darin, den selbst verschuldeten Teil zu beseitigen. Sie schreibt den immer gleichen Einrichtungscode, die Verbindungen zwischen den Teilen und die Tests, die Sie vielleicht ausgelassen hätten. Übrig bleibt der Teil, über den Sie wirklich nachdenken müssen. Das ist der schwere Teil, und der war schon immer schwer zu lesen.

Wenn also jemand sagt: „KI-Code ist schwer zu verstehen“, meint er zum Teil: „Dieses Problem ist schwer zu verstehen.“ Das behebt kein Code-Generator.

## Was sich tatsächlich geändert hat

Das heißt nicht, dass sich nichts geändert hätte. Drei Dinge haben sich geändert, und sie sind das eigentliche Problem.

**Menge.** Früher schrieben Entwickler Code ungefähr so schnell, wie sie ihn verstehen konnten. Das gilt nicht mehr. Ein KI-Agent erzeugt die Änderungen eines ganzen Tages in Minuten. Aber niemand liest schneller als vorher. Die Lücke zwischen geschriebenem und verstandenem Code ist neu, und sie wächst jede Woche.

**Niemand musste ihn verstehen, um ihn zu schreiben.** Wenn jemand im Team etwas Verwirrendes geschrieben hatte, konnten Sie nachfragen, warum. Die Überlegung dahinter gab es irgendwo, auch wenn sie nicht im Code stand. Bei Code von der KI gibt es vielleicht keine Überlegung, die sich rekonstruieren ließe. Wer ihn akzeptiert hat, weiß womöglich nur, dass die Tests bestanden wurden.

**Die Prüfung wurde zum Engpass.** Code zu lesen war schon immer schwerer, als ihn zu schreiben. Jetzt besteht der Großteil der Arbeit aus Lesen. Doch Teams haben nicht geändert, wie sie Code prüfen, wie groß eine Änderung ist oder wer für das verantwortlich ist, was übernommen wird.

Das ist das eigentliche Problem. Ich würde es Verständnisschuld nennen, nicht ein Problem der Codequalität. Der Code ist nicht ungewöhnlich schlecht. Er kommt nur schneller, als irgendjemand ihn aufnehmen kann.

## Was ich Teams rate

Die Antwort ist nicht, diese Werkzeuge nicht mehr zu nutzen. Und auch nicht, auf eine KI zu warten, die schönen Code schreibt. Die Antwort ist, das Verstehen wieder zum Teil der Arbeit zu machen.

- **Wer den Code übernimmt, ist dafür verantwortlich.** Wenn Sie ihn bei der Prüfung nicht erklären können, ist er nicht fertig. Genauso, als hätte ihn jemand aus dem Team geschrieben.
- **Halten Sie Änderungen klein.** Ein KI-Agent erzeugt bereitwillig eine Änderung mit tausend Zeilen. Niemand prüft tausend Zeilen gut. Lassen Sie sich die Änderung in Stücken geben, die Sie wirklich lesen können.
- **Schreiben Sie zuerst auf, was Sie wollen.** Ein paar Zeilen dazu, was die Änderung tun soll und warum. Das gibt der KI ein klareres Ziel. Und es gibt dem nächsten Leser die Erklärung, die der Code nicht liefert.
- **Lassen Sie die KI erklären, nicht nur schreiben.** Bitten Sie sie, die Änderung durchzugehen, ihre Annahmen aufzulisten und Tests für die kniffligen Fälle zu schreiben. Prüfen Sie dann, ob ihre Erklärung zum Code passt.
- **Räumen Sie den Code auf, von dem sie abschaut.** KI-Agenten ahmen den Code um sie herum nach. Ein Projekt mit klaren Namen, einheitlichen Gewohnheiten und ein paar guten Beispielen bekommt bessere Ergebnisse als eines voller Ausnahmen. Das war schon immer ein guter Rat. Jetzt zahlt er sich doppelt aus.

Nichts davon ist neu. Gute Teams mussten das schon immer tun. Nur kommt jetzt viel mehr Code herein.

## Der schwere Teil bleibt

Software ist schwer, weil sie unordentliche Regeln aus der echten Welt in genaue Anweisungen übersetzt. Und jemand muss beide Seiten verstehen. KI ändert, wer die Anweisungen eintippt und wie schnell. Sie ändert nicht das Wesen der Arbeit. Die Teams, die mit diesen Werkzeugen gut vorankommen, warten nicht auf saubereren Code. Sie haben entschieden, dass das Verstehen des Codes weiterhin ihre Aufgabe ist. Und sie haben ihre Arbeit danach ausgerichtet.

Wenn Ihr Team schneller Code ausliefert, als es ihn verstehen kann, lässt sich das lösen. Es ist auch ein großer Teil dessen, worin ich Teams schule. [Erzählen Sie mir, wo Sie feststecken.](/de/#contact)
