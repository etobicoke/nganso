---
layout: ../../../layouts/WritingLayout.astro
title: "RAG in Produktion: Was die Demos verschweigen"
description: "Die Demo einer KI, die aus Ihren Dokumenten antwortet, ist an einem Nachmittag gebaut. Eine Version, der echte Nutzer vertrauen können, ist ein anderes Projekt. Das geht dazwischen schief."
date: 2026-02-15
dateLabel: "2026 · 02"
lang: de
slug: rag-in-production
---

RAG steht für Retrieval-Augmented Generation. Einfach gesagt: Bevor die KI eine Frage beantwortet, sucht sie zuerst die passenden Stellen in Ihren Dokumenten. Dann antwortet sie auf dieser Grundlage. Damit lässt sich die einfachste beeindruckende Demo im KI-Bereich bauen. Sie geben einem Modell ein paar Dokumente, stellen eine Frage, und es antwortet mit Quellenangaben. Das bauen Sie an einem Nachmittag, und alle im Raum sind beeindruckt.

Dann probieren echte Nutzer es mit echten Dokumenten aus, und es fällt auseinander. Auf eine Weise, die die Demo nie gezeigt hat. Keines der folgenden Probleme ist ungewöhnlich. Sie passen nur nicht in eine Fünf-Minuten-Demo, also zeigt sie Ihnen niemand. Das ist die Liste, die ich mir beim ersten Mal gewünscht hätte.

<figure style="margin: 2.4em 0; text-align: center;">
<svg viewBox="0 0 360 652" role="img" aria-label="Eine RAG-Pipeline in Produktion. Dokumente werden in Chunks zerlegt und als Embeddings in einen hybriden Vektor- und Keyword-Index geschrieben, der aktuell gehalten wird. Pro Frage läuft der Ablauf so: Frage, Berechtigungsfilter pro Nutzer, Abruf und Re-Ranking, Generierung mit einem LLM, dann eine Antwort mit Quellen. Evals und Monitoring beobachten die Antworten." style="width: 100%; max-width: 430px; height: auto; display: block; margin: 0 auto;">
<defs>
<marker id="ah" viewBox="0 0 8 8" markerWidth="7" markerHeight="7" refX="6.2" refY="4" orient="auto"><path d="M1,1 L6,4 L1,7" fill="none" stroke="#aab0b8" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/></marker>
<marker id="aha" viewBox="0 0 8 8" markerWidth="7" markerHeight="7" refX="6.2" refY="4" orient="auto"><path d="M1,1 L6,4 L1,7" fill="none" stroke="#2547f4" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/></marker>
</defs>
<style>
.b { fill: var(--bg); stroke: var(--hairline); stroke-width: 1; }
.ba { fill: var(--bg); stroke: var(--accent); stroke-width: 1.6; }
.t { font-family: var(--sans); font-size: 14px; font-weight: 600; fill: var(--ink); }
.ta { font-family: var(--sans); font-size: 14px; font-weight: 600; fill: var(--accent); }
.s { font-family: var(--sans); font-size: 10.5px; fill: var(--gray); }
.lbl { font-family: var(--mono); font-size: 10px; fill: var(--gray); letter-spacing: 0.08em; }
.note { font-family: var(--mono); font-size: 10.5px; fill: var(--accent); letter-spacing: 0.02em; }
.cxn { stroke: #aab0b8; stroke-width: 1.4; }
.cxnd { stroke: var(--accent); stroke-width: 1.4; stroke-dasharray: 3 3; }
</style>
<text x="30" y="16" class="lbl">INDEX · offline gebaut, aktuell</text>
<rect class="b" x="30" y="30" width="300" height="46" rx="8"/>
<text x="180" y="51" text-anchor="middle" class="t">Ihre Dokumente</text>
<text x="180" y="67" text-anchor="middle" class="s">der echte Bestand – chaotisch, doppelt, im Wandel</text>
<line class="cxn" x1="180" y1="76" x2="180" y2="96" marker-end="url(#ah)"/>
<text x="192" y="90" class="lbl">chunken · embedden</text>
<rect class="b" x="30" y="98" width="300" height="52" rx="8"/>
<text x="180" y="119" text-anchor="middle" class="t">Vektor- + Keyword-Index</text>
<text x="180" y="136" text-anchor="middle" class="s">Embeddings für Bedeutung, Keywords für exakte IDs</text>
<text x="180" y="168" text-anchor="middle" class="note">aktuell · nur Geändertes neu embedden</text>
<line x1="30" y1="186" x2="330" y2="186" stroke="#e6e8eb" stroke-width="1"/>
<text x="30" y="202" class="lbl">ABFRAGE · pro Frage, pro Nutzer</text>
<rect class="b" x="30" y="214" width="300" height="44" rx="8"/>
<text x="180" y="235" text-anchor="middle" class="t">Frage</text>
<text x="180" y="250" text-anchor="middle" class="s">in den eigenen Worten des Nutzers</text>
<line class="cxn" x1="180" y1="258" x2="180" y2="276" marker-end="url(#ah)"/>
<rect class="ba" x="30" y="278" width="300" height="52" rx="8"/>
<text x="180" y="299" text-anchor="middle" class="ta">Berechtigungsfilter</text>
<text x="180" y="316" text-anchor="middle" class="s">zuerst auf das gefiltert, was der Nutzer sehen darf</text>
<line class="cxn" x1="180" y1="330" x2="180" y2="348" marker-end="url(#ah)"/>
<rect class="ba" x="30" y="350" width="300" height="52" rx="8"/>
<text x="180" y="371" text-anchor="middle" class="ta">Abruf + Re-Ranking</text>
<text x="180" y="388" text-anchor="middle" class="s">breit abrufen, dann gegen die Anfrage re-ranken</text>
<line class="cxn" x1="180" y1="402" x2="180" y2="420" marker-end="url(#ah)"/>
<rect class="b" x="30" y="422" width="300" height="44" rx="8"/>
<text x="180" y="443" text-anchor="middle" class="t">Generierung (LLM)</text>
<text x="180" y="458" text-anchor="middle" class="s">antwortet nur aus abgerufenem Kontext</text>
<line class="cxn" x1="180" y1="466" x2="180" y2="488" marker-end="url(#ah)"/>
<rect class="ba" x="30" y="490" width="300" height="52" rx="8"/>
<text x="180" y="511" text-anchor="middle" class="ta">Antwort mit Quellen</text>
<text x="180" y="528" text-anchor="middle" class="s">nennt Quellen · lehnt ab bei dünnem Abruf</text>
<line class="cxnd" x1="180" y1="542" x2="180" y2="580" marker-end="url(#aha)"/>
<text x="192" y="566" class="note">beobachtet</text>
<rect class="ba" x="30" y="582" width="300" height="48" rx="8"/>
<text x="180" y="603" text-anchor="middle" class="ta">Evals + Monitoring</text>
<text x="180" y="620" text-anchor="middle" class="s">gegen geprüftes Set bewerten · Drift beobachten</text>
</svg>
<figcaption style="font-family: var(--mono); font-size: var(--fs-small); color: var(--gray); line-height: 1.55; margin-top: 16px; max-width: 430px; margin-left: auto; margin-right: auto;">Eine RAG-Pipeline in Produktion. Blau hervorgehoben – Berechtigungsfilter, Re-Ranking, ehrliche Quellenangaben und Evals – sind die Teile, die eine Fünf-Minuten-Demo auslässt und in denen der Großteil der echten Arbeit steckt.</figcaption>
</figure>

## Die Demo ist eine geschönte Stichprobe

Eine Demo nutzt ein paar saubere Dokumente, die Sie ausgesucht haben, Fragen, die Sie ausgesucht haben, und einen Nutzer: Sie selbst. Im echten Einsatz gibt es Tausende Dokumente, die Sie nicht ausgesucht haben. Fragen von Menschen, die Ihre interne Fachsprache nicht kennen. Und fast gleiche Kopien derselben Datei, die sich stillschweigend widersprechen. Das Modell ist selten der riskante Teil. Das Risiko steckt in dem, was Sie ihm geben.

Wenn mir also jemand eine RAG-Demo zeigt, frage ich nicht nach dem Modell. Ich frage, wie viele Dokumente es sind und wie chaotisch sie sind. Wer die Fragen tatsächlich stellen wird. Und was passieren soll, wenn die Antwort gar nicht in den Dokumenten steht. Das ist das eigentliche Projekt, und die Demo lässt es aus.

## Die richtigen Stellen zu finden entscheidet alles

Wenn der Suchschritt dem Modell die falschen Stellen liefert, rettet auch kein cleverer Prompt die Antwort. Hier liegt der Großteil der echten Arbeit. Und Demos schenken genau dem am wenigsten Aufmerksamkeit.

Das Erste, was schiefgeht: wie Sie Dokumente in Stücke schneiden (man nennt das Chunking). Schneiden Sie zu klein, fehlt einer Stelle der Zusammenhang, den sie braucht. Schneiden Sie zu groß, geht der eine nützliche Satz im Rauschen unter. Und Sie bezahlen für den ganzen zusätzlichen Text. Es gibt keine Einstellung, die für alle passt. Sie hängt von Ihren Dokumenten ab. Ein Rezept aus einem Blogpost funktioniert bei Ihren deshalb nicht unbedingt.

Die Suche nach Bedeutung allein ist außerdem schwächer, als Demos vermuten lassen. Sie findet gut Text, der ungefähr dasselbe bedeutet. Bei exakten Treffern ist sie schlecht: Teilenummern, Fehlercodes, Namen, Daten. Was meistens funktioniert: eine Stichwortsuche neben der Bedeutungssuche laufen lassen und die Ergebnisse zusammenführen. Dann sortiert ein zweites Modell sie neu, je nachdem, wie gut jedes Ergebnis die Frage wirklich beantwortet (das nennt man Re-Ranking). Breit suchen und dann neu sortieren verbessert die Qualität mehr als der Wechsel zu einem schickeren Modell.

<figure style="margin: 2.4em 0; text-align: center;">
<svg viewBox="0 0 360 176" role="img" aria-label="Illustratives Balkendiagramm: Die Retrieval-Qualität ist bei reiner Vektorsuche am niedrigsten, bei hybrider Suche aus Vektor und Keyword höher und bei hybrider Suche mit anschließendem Re-Ranking am höchsten." style="width: 100%; max-width: 400px; height: auto; display: block; margin: 0 auto;">
<text x="30" y="14" font-family="'Instrument Sans',system-ui,sans-serif" font-size="13" font-weight="600" fill="#101418">Retrieval-Qualität</text>
<line x1="30" y1="30" x2="30" y2="168" stroke="#e6e8eb" stroke-width="1"/>
<text x="34" y="42" font-family="'Instrument Sans',system-ui,sans-serif" font-size="12" fill="#4a525c">Nur Vektor</text>
<rect x="30" y="48" width="120" height="16" rx="2" fill="#d3d7dd"/>
<text x="34" y="92" font-family="'Instrument Sans',system-ui,sans-serif" font-size="12" fill="#4a525c">Hybrid &#8212; Vektor + Keyword</text>
<rect x="30" y="98" width="190" height="16" rx="2" fill="#9aa1ab"/>
<text x="34" y="142" font-family="'Instrument Sans',system-ui,sans-serif" font-size="12" font-weight="600" fill="#101418">Hybrid + Re-Ranking</text>
<rect x="30" y="148" width="258" height="16" rx="2" fill="#2547f4"/>
</svg>
<figcaption style="font-family: var(--mono); font-size: var(--fs-small); color: var(--gray); line-height: 1.55; margin-top: 14px; max-width: 400px; margin-left: auto; margin-right: auto;">Illustrativ &mdash; relative Form, keine gemessenen Werte. Hybrides Retrieval plus Re-Ranker schlägt den Griff zu einem schickeren Embedding-Modell.</figcaption>
</figure>

## Die Dokumente ändern sich am nächsten Tag

Eine Demo lädt ihre Dokumente einmal. Echte Dokumente ändern sich. Richtlinien werden aktualisiert, Preise ändern sich, alte Versionen werden gelöscht. Wenn Ihr System nicht mithält, zitiert es selbstsicher die Antwort vom letzten Quartal. Und die wirkt genauso überzeugend wie die richtige.

Den Index aktuell zu halten ist also echte Entwicklungsarbeit, kein Aufräumen für später. Sie müssen merken, wenn sich eine Quelle geändert hat. Sie verarbeiten nur das Geänderte neu und entfernen, was weg ist. Planen Sie das früh ein. Es nachträglich in ein System einzubauen, das von unveränderlichen Dokumenten ausging, ist mühsam.

## Berechtigungen gehören in den Suchschritt

Das ist der Punkt, der Leute den Job kostet. Deshalb sage ich es deutlich. Wenn manche Nutzer Dokumente sehen dürfen, die andere nicht sehen dürfen, muss die Prüfung bei der Suche passieren. Für jeden Nutzer einzeln, bevor irgendetwas das Modell erreicht. Alles zu durchsuchen und die KI zu bitten, ein Geheimnis zu bewahren, funktioniert nicht. Sagen Sie dem Modell, es soll eine vertrauliche Stelle ignorieren, und es fasst sie trotzdem fröhlich zusammen.

Wenn Sie Berechtigungen erst am Ende hinzufügen, haben Sie ein Datenleck mit Chatfenster gebaut. Jedes Stück jedes Dokuments muss mitführen, wer es sehen darf. Und jede Frage muss danach gefiltert werden, wer fragt, bevor die Suche läuft.

## Ohne Tests raten Sie

Die unbequeme Wahrheit: Ohne eine Möglichkeit, Antworten zu messen (man nennt das Evals), können Sie nicht sagen, ob eine Änderung etwas besser oder schlechter gemacht hat. Sie passen einen Prompt an, probieren ein paar Fragen aus und finden, dass es sich besser anfühlt. Dann liefern Sie etwas Schlechteres aus und merken es einen Monat lang nicht.

Sie brauchen ein echtes Testset: Fragen mit bekannten guten Antworten, entnommen aus der tatsächlichen Nutzung. Dazu eine Möglichkeit, neue Antworten daran zu bewerten, ohne jede von Hand zu prüfen. Das muss nicht aufwendig sein. Hundert typische Fragen und ein ehrliches Bewertungsschema schlagen bereits das Bauchgefühl. Bauen Sie es früh. Denn jede andere Entscheidung ist geraten, solange Sie nicht messen können: wie Sie Dokumente schneiden, wie Sie neu sortieren, welches Modell Sie nutzen.

## Geschwindigkeit und Kosten sind Produktentscheidungen

Suchen, neu sortieren, dann die Antwort schreiben: Jeder Schritt kostet Zeit und Geld. Der Demo fällt das nicht auf, weil sie einmal läuft. Ein echtes System läuft den ganzen Tag, und Nutzer spüren jede zusätzliche Sekunde.

<figure style="margin: 2.4em 0; text-align: center;">
<svg viewBox="0 0 360 96" role="img" aria-label="Illustrativer gestapelter Balken, der zeigt, wie sich die Zeit einer Anfrage auf Abruf, Re-Ranking und Generierung verteilt, wobei die Generierung den größten Anteil hat." style="width: 100%; max-width: 400px; height: auto; display: block; margin: 0 auto;">
<text x="30" y="14" font-family="'Instrument Sans',system-ui,sans-serif" font-size="13" font-weight="600" fill="#101418">Wo eine Anfrage ihre Zeit verbringt</text>
<rect x="30" y="32" width="54" height="30" fill="#d3d7dd"/>
<rect x="84" y="32" width="66" height="30" fill="#9aa1ab"/>
<rect x="150" y="32" width="180" height="30" fill="#2547f4"/>
<line x1="84" y1="32" x2="84" y2="62" stroke="#ffffff" stroke-width="1.5"/>
<line x1="150" y1="32" x2="150" y2="62" stroke="#ffffff" stroke-width="1.5"/>
<text x="57" y="80" text-anchor="middle" font-family="'IBM Plex Mono',ui-monospace,monospace" font-size="10.5" fill="#4a525c">Abruf</text>
<text x="117" y="80" text-anchor="middle" font-family="'IBM Plex Mono',ui-monospace,monospace" font-size="10.5" fill="#4a525c">Re-Rank</text>
<text x="240" y="80" text-anchor="middle" font-family="'IBM Plex Mono',ui-monospace,monospace" font-size="10.5" fill="#4a525c">Generierung (LLM)</text>
</svg>
<figcaption style="font-family: var(--mono); font-size: var(--fs-small); color: var(--gray); line-height: 1.55; margin-top: 14px; max-width: 400px; margin-left: auto; margin-right: auto;">Illustrativ &mdash; der Generierungsschritt dominiert meist die Latenz; die genaue Aufteilung hängt vom Setup ab.</figcaption>
</figure>

Diese Entscheidungen prägen das Produkt. Man repariert sie nicht später. Wie viel Text können Sie sich pro Frage leisten? Wäre ein kleineres Modell mit besserer Suche günstiger und gut genug? Können Sie Antworten auf häufige Fragen wiederverwenden? Entscheiden Sie das beim Entwurf, nicht erst, wenn die Finanzabteilung die erste Rechnung sieht.

## Es erfindet trotzdem Dinge

Erst nachzuschlagen verringert erfundene Antworten. Es beseitigt sie nicht. Das Modell behauptet trotzdem manchmal etwas, das nicht in den Quellen steht. Oder es vermischt zwei Stellen zu einer Aussage, die keine von beiden macht.

Zwei Dinge helfen. Lassen Sie es Quellen nennen: Jede Aussage verweist auf eine Stelle, die der Nutzer öffnen und prüfen kann. So lässt sich die Antwort überprüfen, statt einer Blackbox zu vertrauen. Und lassen Sie es Nein sagen: Wenn die Suche nichts Brauchbares findet, ist die richtige Antwort „Dazu habe ich nichts“, keine glatte Vermutung. Ein System, das weiß, wann es schweigen sollte, ist mehr wert als eines, das immer eine Antwort hat.

## Was ich tatsächlich mache

Fangen Sie einfach an. Stichwort- plus Bedeutungssuche mit Re-Ranking schlägt einen komplizierten Aufbau, bei dem Sie Fehler nicht finden. Bauen Sie das Testset, bevor Sie irgendetwas feinjustieren. Legen Sie die Zugriffskontrolle vom ersten Tag an in den Suchschritt, nicht erst im letzten Sprint. Lassen Sie Antworten ihre Quellen nennen, und lassen Sie sie ablehnen. Und lesen Sie nach dem Start die echten Fragen, die Menschen stellen. Sie werden verändern, wie Sie Ihre Dokumente schneiden und ordnen. Stärker als jede Planung vorab.

Nichts davon taucht in der Demo auf, und all das ist die eigentliche Arbeit. Der Abstand zwischen einer RAG-Demo und einem System, dem Menschen echte Arbeit anvertrauen, ist das ganze Projekt. Und genau dafür lohnt es sich zu bezahlen.

Wenn Sie eine Demo haben, die alle beeindruckt hat und dann ins Stocken geraten ist: [Genau diese Lücke schließe ich.](/de/#contact)
