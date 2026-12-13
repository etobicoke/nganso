---
layout: ../../../layouts/WritingLayout.astro
title: "RAG in Produktion: Was die Demos verschweigen"
description: "Eine Retrieval-Demo ist an einem Nachmittag gebaut. Die Version, der echte Nutzer vertrauen, ist ein anderes Projekt. Das geht zwischen beiden typischerweise schief."
date: 2026-02-15
dateLabel: "2026 · 02"
lang: de
slug: rag-in-production
---

Retrieval-Augmented Generation ist die einfachste beeindruckende Demo im KI-Bereich. Man richtet ein Modell auf ein paar Dokumente, baut eine Vektorsuche dazu, stellt eine Frage und sieht zu, wie es mit Quellenangaben antwortet. Das ist an einem Nachmittag zusammengesteckt und bringt einen ganzen Raum zum Nicken.

Dann geben Sie es echten Nutzern, mit echten Dokumenten, und es fällt auf eine Weise auseinander, die die Demo nie angedeutet hat. Keiner der folgenden Fehler ist exotisch. Es sind nur die Teile, die nicht in eine Fünf-Minuten-Demo passen, also zeigt sie Ihnen niemand. Das ist die Liste, die ich mir beim ersten Mal gewünscht hätte.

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

Eine Demo läuft auf einer Handvoll sauberer Dokumente, die Sie ausgesucht haben, mit Fragen, die Sie ausgesucht haben, und einem Nutzer, der ebenfalls Sie sind. In Produktion gibt es Tausende Dokumente, die Sie nicht ausgesucht haben, Fragen von Menschen, die Ihr internes Vokabular nicht kennen, und fast identische Dateien, die sich stillschweigend widersprechen. Das Modell war selten der riskante Teil. Das Risiko steckt in allem, was Sie ihm füttern.

Wenn mir also jemand eine RAG-Demo zeigt, frage ich nicht nach dem Modell. Ich frage, wie viele Dokumente es sind, wie chaotisch sie sind, wer tatsächlich Fragen stellen wird und was passieren soll, wenn die Antwort gar nicht im Bestand steht. Das ist das eigentliche Projekt, und genau diesen Teil lässt die Demo aus.

## Retrieval entscheidet alles

Wenn der Retrieval-Schritt dem Modell die falschen Passagen liefert, rettet das keine noch so gute Prompt-Formulierung. Hier liegt der Großteil der echten Arbeit, und hier schaut man bei Demos am wenigsten hin.

Chunking ist das Erste, was schiefgeht. Zerlegen Sie Dokumente zu klein, schneiden Sie eine Passage von dem Kontext ab, den sie braucht; zu groß, und der relevante Satz geht im Rauschen unter, während Sie Ihr Token-Budget verbrennen. Es gibt keine Einstellung, die für alle passt, weil sie von Ihren Dokumenten abhängt – deshalb können Sie kein Chunking-Rezept aus einem Blogpost übernehmen und erwarten, dass es bei Ihren hält.

Reine Vektorähnlichkeit ist außerdem schwächer, als die Demos vermuten lassen. Embeddings sind gut bei „das bedeutet ungefähr dasselbe“ und schlecht bei exakten Treffern wie Teilenummern, Fehlercodes, Namen und Daten. Was meistens funktioniert, ist hybrides Retrieval: Keyword-Suche neben der Vektorsuche laufen lassen, die Ergebnisse zusammenführen und die zusammengeführte Menge dann mit einem Modell re-ranken, das die eigentliche Anfrage gegen jeden Kandidaten liest. Breit abrufen und dann re-ranken bringt mehr für die Qualität als der Griff zu einem schickeren Embedding-Modell.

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

## Der Index veraltet sofort

Eine Demo indexiert ihre Dokumente einmal. Echte Dokumente ändern sich. Richtlinien werden überarbeitet, Preise ändern sich, alte Versionen werden gelöscht. Wenn Ihr Index diesen Änderungen nicht folgt, zitiert das System mit voller Überzeugung die Antwort vom letzten Quartal – und sie wirkt genauso überzeugend wie die richtige.

Aktualität ist also ein echtes Engineering-Problem, kein späteres Aufräumen: erkennen, dass sich eine Quelle geändert hat, nur das Geänderte neu embedden und entfernen, was weg ist. Klären Sie das früh. Inkrementelles Re-Indexing an ein System anzuflanschen, das von einem eingefrorenen Bestand ausging, ist eine elende Nachrüstung.

## Berechtigungen gehören in die Retrieval-Schicht

Das ist der Punkt, der Leute den Job kostet, also sage ich es deutlich. Wenn Ihr Bestand Dokumente enthält, die verschiedene Nutzer sehen dürfen, muss die Zugriffsprüfung beim Retrieval passieren, pro Nutzer gefiltert, bevor irgendetwas das Modell erreicht. Über alles abzurufen und darauf zu vertrauen, dass der Prompt ein Geheimnis bewahrt, funktioniert nicht. Bitten Sie das Modell höflich, die vertrauliche Passage zu ignorieren, und es fasst sie trotzdem fröhlich zusammen.

Kommen die Berechtigungen erst am Ende dazu, haben Sie ein Datenleck mit Chatfenster ausgeliefert. Jeder Chunk muss mitführen, wer ihn sehen darf, und jede Anfrage muss nach dem Fragenden filtern, bevor sie irgendetwas abruft.

## Ohne Evals raten Sie

Jetzt der unbequeme Punkt: Ohne Evaluierung können Sie gar nicht sagen, ob eine Änderung geholfen oder geschadet hat. Sie passen einen Prompt an, prüfen stichprobenartig ein paar Fragen, finden, dass es sich besser anfühlt, und liefern eine Regression aus, die Ihnen einen Monat lang nicht auffällt.

Sie brauchen ein echtes Evaluierungsset: Fragen mit nachweislich guten Antworten, entnommen aus der tatsächlichen Nutzung, plus eine Möglichkeit, neue Antworten daran zu messen, ohne das jedes Mal von Hand zu tun. Für den Anfang muss das nicht aufwendig sein. Hundert repräsentative Fragen und ein ehrliches Bewertungsschema schlagen bereits das Bauchgefühl. Bauen Sie es früh, denn alles Nachgelagerte (Chunking, Re-Ranking, Modellwahl) ist geraten, solange Sie es nicht messen können.

## Latenz und Kosten sind Produktentscheidungen

Abrufen, re-ranken, dann generieren – und jede Stufe kostet Zeit und Geld. Der Demo fällt das nicht auf, weil sie einmal läuft. Produktion läuft den ganzen Tag, und Nutzer spüren jede zusätzliche Sekunde.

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

Diese Dinge prägen das Produkt; man optimiert sie nicht irgendwann später. Wie viel Kontext können Sie sich pro Aufruf leisten? Wäre ein kleineres Modell mit besserem Retrieval günstiger und trotzdem gut genug? Können Sie die häufigen Fragen cachen? Entscheiden Sie das beim Entwurf, nicht erst, wenn die Finanzabteilung die erste Rechnung liest.

## Es erfindet trotzdem Dinge

Retrieval reduziert Halluzinationen. Es beseitigt sie nicht. Das Modell wird gelegentlich trotzdem etwas behaupten, das die Quellen nicht hergeben, oder zwei Passagen zu einer Aussage verschmelzen, die keine von beiden trifft.

Zwei Dinge helfen. Lassen Sie es zitieren: Jede Aussage wird an eine Passage gebunden, die der Nutzer öffnen und prüfen kann, sodass das System nachvollziehbar ist statt einer Blackbox. Und lassen Sie es ablehnen: Wenn der Abruf leer oder dünn zurückkommt, ist die richtige Antwort „Dazu habe ich nichts“, nicht eine glatte Vermutung. Ein System, das weiß, wann es nichts sagen sollte, ist mehr wert als eines, das immer etwas zu sagen hat.

## Wozu ich tatsächlich greife

Fangen Sie langweilig an. Hybrides Retrieval und ein Re-Ranker schlagen eine aufwendige Pipeline, die Sie nicht debuggen können. Bauen Sie das Eval-Set, bevor Sie irgendetwas tunen. Legen Sie die Zugriffskontrolle ab dem ersten Commit in die Retrieval-Schicht, nicht erst im letzten Sprint. Lassen Sie Antworten ihre Quellen nennen, und lassen Sie sie ablehnen. Und beobachten Sie echte Anfragen, sobald Sie live sind, denn die Fragen, die Menschen tatsächlich stellen, werden Ihr Chunking und Ihren Bestand stärker umformen als jede noch so gründliche Vorabplanung.

Nichts davon taucht in der Demo auf, und all das ist die eigentliche Arbeit. Der Abstand zwischen einer RAG-Demo und einem RAG-System, dem Menschen echte Arbeit anvertrauen, ist das ganze Engagement – und genau der Teil, für den es sich zu bezahlen lohnt.

Wenn Sie eine Demo haben, die alle begeistert hat und dann ins Stocken geraten ist: [Genau diese Lücke schließe ich.](/de/#contact)
