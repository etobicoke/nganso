---
layout: ../../../layouts/WritingLayout.astro
title: "Die Lücke zwischen KI-Demo und Produktion"
description: "Die meisten KI-Projekte bleiben in der Lücke zwischen einer Demo, die alle beeindruckt hat, und Software, die tatsächlich läuft, stecken. Diese Lücke ist die eigentliche Arbeit – und das steckt darin."
date: 2026-07-01
dateLabel: "2026 · 07"
lang: de
slug: demo-to-production
---

Die meisten KI-Projekte scheitern nicht an einer schlechten Idee. Sie scheitern in der Lücke zwischen einer Demo, die alle beeindruckt hat, und Software, die tatsächlich läuft. Ich habe das oft genug erlebt, dass das Schließen dieser Lücke heute meine ganze Arbeit ist: Ich arbeite eingebettet in Ihrem Team, in Ihrer Codebasis, und übergebe laufende Software statt einer Empfehlung dazu.

Wenn Leute „Berater“ hören, denken sie an Folien: eine Discovery-Phase, ein Reifegrad-Assessment, ein paar Slides, am Ende eine Rechnung. Ich habe viele solcher Decks gelesen, und einige waren wirklich gut. Keines davon war Software, die lief.

## Die Lücke, für die niemand zuständig ist

Ich sehe immer wieder dasselbe. Ein Unternehmen beschließt, dass es KI einsetzen sollte. Jemand baut eine Demo, intern oder über einen Dienstleister, und sie ist beeindruckend genug, dass alle begeistert sind. Dann vergehen ein paar Quartale, nichts ist live, und niemand kann so recht erklären, woran es hängt.

Die Erklärung ist meistens, dass Demo und echtes System nie dasselbe Projekt waren – und das zweite ist deutlich schwieriger. Eine Demo muss nur zeigen, dass die Idee überhaupt funktionieren kann. Produktion muss nächsten Dienstag noch halten, für Nutzer, die Dinge anders formulieren als erwartet, auf Daten, die sich letzte Woche geändert haben, zu Kosten, die sich rechtfertigen lassen, und ohne je ein Dokument anzuzeigen, das nicht angezeigt werden darf. Diese Probleme liegen zwischen den Leuten, die das Geschäft verstehen, und den Leuten, die den Code schreiben können. Die Strategieseite hört am diesseitigen Rand auf. Externe Dienstleister warten am anderen Ufer auf eine fertige Spezifikation. Der Teil dazwischen ist meist niemandes Aufgabe – und genau dort wird das System tatsächlich gebaut.

## Was „eingebettet“ wirklich heißt

Ich arbeite aus Ihrem Team heraus, in Ihrer Codebasis, an Ihrem Problem, und was ich übergebe, ist laufende Software statt eines Dokuments darüber. Konkret sieht das so aus:

- Ich bin in Ihren Standups und in Ihrem Slack, nicht in einem monatlichen Steuerungstermin.
- Der Code, den ich schreibe, landet in Ihrem Repository, in Ihrem Stack, reviewt von Ihren Entwicklern.
- Was Ihnen am Ende bleibt, ist ein System, das Ihr Team ohne mich betreiben und weiterentwickeln kann.
- Ich lerne genug über Ihre Domäne, um die kleinen Entscheidungen selbst zu treffen, denn an den kleinen Entscheidungen bleiben diese Projekte hängen.

Der letzte Punkt wird leicht unterschätzt. Was ein KI-Projekt meistens zu Fall bringt, ist nicht das Modell. Es ist der Berg unspektakulärer Entscheidungen drumherum: Welches Dokument gilt als maßgebliche Quelle, was heißt „korrekt“ überhaupt bei einem Retrieval-Ergebnis, wer darf welche Antwort sehen, was soll das System tun, wenn es sich nicht sicher ist. Jemand, der nah an der Arbeit ist, klärt das an einem Nachmittag. Jemand, der einmal im Monat vorbeikommt, kann das nicht – also wartet das Projekt auf ihn.

## Warum KI das verschärft

Ich baue seit fast zwanzig Jahren Produktivsysteme, und vieles davon hat mit der aktuellen Welle nichts zu tun: Cloud-Migrationen, Daten-Tooling, Visualisierungsarbeit für Banken. Eingebettet zu sein hat bei all dem geholfen. KI erhöht nur den Preis dafür, es nicht zu sein, weil sie den Abstand zwischen „sieht aus, als würde es funktionieren“ und „funktioniert“ vergrößert.

Ein normales Feature funktioniert entweder oder wirft einen sichtbaren Fehler. Ein KI-Feature kann gleichzeitig flüssig und falsch sein, und die falsche Version sieht genauso aus wie die richtige. Das erkennen Sie nicht auf einer Folie und nicht in einer Spezifikation aus dem letzten Quartal. Sie erkennen es, indem Sie im System sind, während es läuft, echte Eingaben beobachten und die Evaluierung bauen, die Ihnen sagt, wann es abzudriften beginnt. Das ist Handarbeit, und sie übersteht es nicht, an jemanden übergeben zu werden, der nie nah dran war.

## Wie ich arbeite

Ich teile Engagements in drei Schritte, und die entsprechen bewusst meinen Leistungen.

Erstens ein Audit. Bevor ich irgendetwas schreibe, suche ich die ein oder zwei Stellen, an denen KI in Ihrem Unternehmen wirklich ihren Wert hat – und die Stellen, an denen sie es klar nicht hat. Ein großer Teil des Nutzens liegt darin, die spannenden, aber sinnlosen Ideen früh zu beerdigen.

Dann der Aufbau. Ich arbeite eingebettet und liefere die echte Version, angebunden an Ihre Systeme, mit den langweiligen Produktionsteilen erledigt: Zugriffskontrolle, Evaluierung, Monitoring, ein Kostenprofil, das den Kontakt mit der Finanzabteilung übersteht. Kein Prototyp, der ein zweites Projekt braucht, um echt zu werden.

Dann die Übergabe. Sie ist gelungen, wenn Ihr Team das System ohne mich betreiben und erweitern kann. Ich schreibe die Dokumentation, arbeite im Pairing mit Ihren Entwicklern und mache mich bewusst überflüssig. Würde ich zu einer dauerhaften Abhängigkeit, wäre das ein Versagen meinerseits.

## Für wen das nicht passt

Ich sage es offen. Wenn Sie ein Festpreisangebot auf eine bereits eingefrorene Spezifikation wollen, brauchen Sie einen Auftragnehmer – und das ist ein völlig berechtigter Wunsch. Wenn Sie ein ausgefeiltes Dokument für den Vorstand brauchen, beauftragen Sie jemanden, der großartig in Dokumenten ist. Diese Arbeit ist nah dran, iterativ und während sie läuft ein wenig unordentlich, und sie verlangt von Ihrem Team, jemanden hereinzulassen. Was Sie zurückbekommen, ist Software, die existiert, und Menschen, die verstehen, wie sie funktioniert.

## Wenn wir zusammenarbeiten

Sie bekommen jemanden, der im Raum und im Code ist und dafür geradesteht, ob das Ding läuft – statt einer Empfehlung, die Sie dann selbst umsetzen müssen. Das ist das Angebot. Viele Unternehmen stecken bei *„wir sollten KI einsetzen“* fest, und von dort zu etwas Echtem in Produktion zu kommen, ist der schwierige Teil.

Genau diesen Teil übernehme ich. [Erzählen Sie mir, wo Sie feststecken.](/de/#contact)
