---
layout: ../../../layouts/WritingLayout.astro
title: "Le RAG en production : ce que les démos ne vous disent pas"
description: "Une démo de recherche documentaire se monte en un après-midi. La version à laquelle de vrais utilisateurs font confiance est un autre projet. Voici ce qui tend à mal tourner entre les deux."
date: 2026-02-15
dateLabel: "2026 · 02"
lang: fr
slug: rag-in-production
---

La génération augmentée par la recherche (RAG) est la démo impressionnante la plus facile de l'IA. Pointez un modèle vers quelques documents, branchez une recherche vectorielle, posez une question et regardez-le répondre en citant ses sources. Vous pouvez monter ça en un après-midi et faire hocher la tête à toute une salle.

Puis vous le confiez à de vrais utilisateurs, avec de vrais documents, et il commence à se défaire d'une façon que la démo n'avait jamais laissé deviner. Aucun des échecs ci-dessous n'est exotique. Ce sont simplement les parties qui ne tiennent pas dans une démo de cinq minutes, alors personne ne vous les montre. C'est la liste que j'aurais aimé avoir la première fois.

<figure style="margin: 2.4em 0; text-align: center;">
<svg viewBox="0 0 360 652" role="img" aria-label="Un pipeline RAG en production. Les documents sont découpés et convertis en embeddings dans un index hybride vectoriel et par mots-clés, tenu à jour. Pour chaque question, le flux est : question, filtre de permissions par utilisateur, recherche et reclassement, génération par un LLM, puis une réponse sourcée. Des évaluations et une supervision observent les réponses." style="width: 100%; max-width: 430px; height: auto; display: block; margin: 0 auto;">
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
<text x="30" y="16" class="lbl">INDEX · construit hors ligne, tenu à jour</text>
<rect class="b" x="30" y="30" width="300" height="46" rx="8"/>
<text x="180" y="51" text-anchor="middle" class="t">Vos documents</text>
<text x="180" y="67" text-anchor="middle" class="s">le vrai corpus — désordonné, dupliqué, changeant</text>
<line class="cxn" x1="180" y1="76" x2="180" y2="96" marker-end="url(#ah)"/>
<text x="192" y="90" class="lbl">découpage · embedding</text>
<rect class="b" x="30" y="98" width="300" height="52" rx="8"/>
<text x="180" y="119" text-anchor="middle" class="t">Index vectoriel + mots-clés</text>
<text x="180" y="136" text-anchor="middle" class="s">sens : embeddings · ID exacts : mots-clés</text>
<text x="180" y="168" text-anchor="middle" class="note">à jour · ne ré-encoder que ce qui change</text>
<line x1="30" y1="186" x2="330" y2="186" stroke="#e6e8eb" stroke-width="1"/>
<text x="30" y="202" class="lbl">SERVICE · par question, par utilisateur</text>
<rect class="b" x="30" y="214" width="300" height="44" rx="8"/>
<text x="180" y="235" text-anchor="middle" class="t">Question</text>
<text x="180" y="250" text-anchor="middle" class="s">dans les mots de l'utilisateur</text>
<line class="cxn" x1="180" y1="258" x2="180" y2="276" marker-end="url(#ah)"/>
<rect class="ba" x="30" y="278" width="300" height="52" rx="8"/>
<text x="180" y="299" text-anchor="middle" class="ta">Filtre de permissions</text>
<text x="180" y="316" text-anchor="middle" class="s">filtré d'abord selon les droits de l'utilisateur</text>
<line class="cxn" x1="180" y1="330" x2="180" y2="348" marker-end="url(#ah)"/>
<rect class="ba" x="30" y="350" width="300" height="52" rx="8"/>
<text x="180" y="371" text-anchor="middle" class="ta">Recherche + reclassement</text>
<text x="180" y="388" text-anchor="middle" class="s">ratisser large, puis reclasser selon la requête</text>
<line class="cxn" x1="180" y1="402" x2="180" y2="420" marker-end="url(#ah)"/>
<rect class="b" x="30" y="422" width="300" height="44" rx="8"/>
<text x="180" y="443" text-anchor="middle" class="t">Génération (LLM)</text>
<text x="180" y="458" text-anchor="middle" class="s">réponse tirée du seul contexte récupéré</text>
<line class="cxn" x1="180" y1="466" x2="180" y2="488" marker-end="url(#ah)"/>
<rect class="ba" x="30" y="490" width="300" height="52" rx="8"/>
<text x="180" y="511" text-anchor="middle" class="ta">Réponse sourcée</text>
<text x="180" y="528" text-anchor="middle" class="s">sources citées · refus si la recherche est maigre</text>
<line class="cxnd" x1="180" y1="542" x2="180" y2="580" marker-end="url(#aha)"/>
<text x="192" y="566" class="note">observe</text>
<rect class="ba" x="30" y="582" width="300" height="48" rx="8"/>
<text x="180" y="603" text-anchor="middle" class="ta">Évaluations + supervision</text>
<text x="180" y="620" text-anchor="middle" class="s">score vs jeu de référence · surveiller la dérive</text>
</svg>
<figcaption style="font-family: var(--mono); font-size: var(--fs-small); color: var(--gray); line-height: 1.55; margin-top: 16px; max-width: 430px; margin-left: auto; margin-right: auto;">Un pipeline RAG en production. En bleu — filtrage des permissions, reclassement, citations honnêtes et évaluations — les parties qu'une démo de cinq minutes saute, et où se trouve l'essentiel du vrai travail.</figcaption>
</figure>

## La démo est un échantillon truqué

Une démo tourne sur une poignée de documents propres que vous avez choisis, des questions que vous avez choisies, et un utilisateur qui est aussi vous. La production, ce sont des milliers de documents que vous n'avez pas choisis, des questions de gens qui ne connaissent pas votre vocabulaire interne, et des fichiers presque identiques qui se contredisent discrètement. Le modèle était rarement la partie risquée. Le risque est dans tout ce que vous lui donnez.

Alors quand quelqu'un me montre une démo de RAG, je ne pose pas de questions sur le modèle. Je demande combien de documents, à quel point ils sont désordonnés, qui va réellement poser les questions, et ce qui doit se passer quand la réponse n'est pas du tout dans le corpus. C'est ça, le vrai projet, et c'est la partie que la démo saute.

## La recherche décide de tout

Si l'étape de recherche donne au modèle les mauvais passages, aucune formulation de prompt ne le sauvera. C'est là que se trouve l'essentiel du vrai travail, et c'est aussi là que les démos portent le moins d'attention.

Le découpage (chunking) est la première chose à rater. Découpez les documents trop petit et vous coupez un passage du contexte dont il a besoin ; trop grand et la phrase pertinente se noie dans le bruit pendant que vous brûlez votre budget de tokens. Aucun réglage ne convient à tout le monde, parce que tout dépend de vos documents, et c'est pourquoi vous ne pouvez pas reprendre une recette de découpage dans un article de blog et vous attendre à ce qu'elle tienne sur les vôtres.

La simple similarité vectorielle est aussi plus faible que les démos ne le laissent croire. Les embeddings sont bons pour « ces deux textes veulent dire à peu près la même chose » et mauvais pour les correspondances exactes comme les numéros de pièces, les codes d'erreur, les noms et les dates. Ce qui fonctionne généralement, c'est la recherche hybride : lancer une recherche par mots-clés à côté de la recherche vectorielle, fusionner les résultats, puis reclasser l'ensemble fusionné avec un modèle qui lit la vraie requête face à chaque candidat. Ratisser large puis reclasser apporte plus à la qualité que de se tourner vers un modèle d'embeddings plus sophistiqué.

<figure style="margin: 2.4em 0; text-align: center;">
<svg viewBox="0 0 360 176" role="img" aria-label="Graphique à barres illustratif : la qualité de recherche est la plus faible avec la recherche vectorielle seule, meilleure avec la recherche hybride vectorielle et par mots-clés, et la meilleure avec la recherche hybride suivie d'un reclassement." style="width: 100%; max-width: 400px; height: auto; display: block; margin: 0 auto;">
<text x="30" y="14" font-family="'Instrument Sans',system-ui,sans-serif" font-size="13" font-weight="600" fill="#101418">Qualité de la recherche</text>
<line x1="30" y1="30" x2="30" y2="168" stroke="#e6e8eb" stroke-width="1"/>
<text x="34" y="42" font-family="'Instrument Sans',system-ui,sans-serif" font-size="12" fill="#4a525c">Vectoriel seul</text>
<rect x="30" y="48" width="120" height="16" rx="2" fill="#d3d7dd"/>
<text x="34" y="92" font-family="'Instrument Sans',system-ui,sans-serif" font-size="12" fill="#4a525c">Hybride &#8212; vectoriel + mots-clés</text>
<rect x="30" y="98" width="190" height="16" rx="2" fill="#9aa1ab"/>
<text x="34" y="142" font-family="'Instrument Sans',system-ui,sans-serif" font-size="12" font-weight="600" fill="#101418">Hybride + reclassement</text>
<rect x="30" y="148" width="258" height="16" rx="2" fill="#2547f4"/>
</svg>
<figcaption style="font-family: var(--mono); font-size: var(--fs-small); color: var(--gray); line-height: 1.55; margin-top: 14px; max-width: 400px; margin-left: auto; margin-right: auto;">Illustratif &mdash; forme relative, pas des chiffres mesurés. Une recherche hybride avec un reclassement fait mieux qu'un modèle d'embeddings plus sophistiqué.</figcaption>
</figure>

## L'index est périmé tout de suite

Une démo indexe ses documents une seule fois. Les vrais documents bougent. Les politiques sont révisées, les prix changent, les anciennes versions sont supprimées. Si votre index ne suit pas ces changements, le système citera la réponse du trimestre dernier avec une assurance totale, et elle paraîtra tout aussi convaincante que la bonne.

La fraîcheur est donc un vrai problème d'ingénierie, pas un nettoyage pour plus tard : détecter qu'une source a changé, ré-encoder uniquement ce qui a changé, et retirer ce qui a disparu. Réglez-le tôt. Greffer une réindexation incrémentale sur un système qui supposait un corpus figé est une rénovation pénible.

## Les permissions vivent dans la couche de recherche

C'est celle qui fait perdre leur emploi à des gens, alors je vais être direct. Si votre corpus contient des documents que différents utilisateurs ont le droit de voir, le contrôle d'accès doit se faire au moment de la recherche, filtré par utilisateur, avant que quoi que ce soit n'atteigne le modèle. Chercher dans tout et compter sur le prompt pour garder un secret ne fonctionne pas. Demandez poliment au modèle d'ignorer le passage confidentiel, et il le résumera quand même avec entrain.

Ajoutez les permissions à la fin, et ce que vous avez livré est une fuite de données avec une interface de chat par-dessus. Chaque fragment doit porter qui peut le voir, et chaque requête doit filtrer selon la personne qui la pose avant de récupérer quoi que ce soit.

## Sans évaluations, vous devinez

Voici la plus inconfortable : sans évaluation, vous ne pouvez pas vraiment savoir si un changement a aidé ou nui. Vous ajusterez un prompt, vérifierez quelques questions au hasard, déciderez que ça semble mieux, et livrerez une régression que vous ne remarquerez pas avant un mois.

Il vous faut un vrai jeu d'évaluation : des questions avec des réponses de référence, tirées de l'usage réel, plus un moyen de noter les nouvelles réponses par rapport à elles sans le faire à la main à chaque fois. Pas besoin que ce soit sophistiqué au départ. Une centaine de questions représentatives et une grille honnête valent déjà mieux que de se fier à l'impression. Construisez-le tôt, parce que tout ce qui vient après (découpage, reclassement, choix du modèle) reste une supposition tant que vous ne pouvez pas le mesurer.

## La latence et le coût sont des décisions produit

Chercher, reclasser, puis générer : chaque étape coûte du temps et de l'argent. La démo ne le remarque pas parce qu'elle ne tourne qu'une fois. La production tourne toute la journée, et les utilisateurs sentent chaque seconde de trop.

<figure style="margin: 2.4em 0; text-align: center;">
<svg viewBox="0 0 360 96" role="img" aria-label="Barre empilée illustrative montrant la répartition du temps d'une requête entre recherche, reclassement et génération, l'étape de génération occupant la plus grande part." style="width: 100%; max-width: 400px; height: auto; display: block; margin: 0 auto;">
<text x="30" y="14" font-family="'Instrument Sans',system-ui,sans-serif" font-size="13" font-weight="600" fill="#101418">Où une requête passe son temps</text>
<rect x="30" y="32" width="54" height="30" fill="#d3d7dd"/>
<rect x="84" y="32" width="66" height="30" fill="#9aa1ab"/>
<rect x="150" y="32" width="180" height="30" fill="#2547f4"/>
<line x1="84" y1="32" x2="84" y2="62" stroke="#ffffff" stroke-width="1.5"/>
<line x1="150" y1="32" x2="150" y2="62" stroke="#ffffff" stroke-width="1.5"/>
<text x="57" y="80" text-anchor="middle" font-family="'IBM Plex Mono',ui-monospace,monospace" font-size="10.5" fill="#4a525c">recherche</text>
<text x="117" y="80" text-anchor="middle" font-family="'IBM Plex Mono',ui-monospace,monospace" font-size="10.5" fill="#4a525c">re-rank</text>
<text x="240" y="80" text-anchor="middle" font-family="'IBM Plex Mono',ui-monospace,monospace" font-size="10.5" fill="#4a525c">génération (LLM)</text>
</svg>
<figcaption style="font-family: var(--mono); font-size: var(--fs-small); color: var(--gray); line-height: 1.55; margin-top: 14px; max-width: 400px; margin-left: auto; margin-right: auto;">Illustratif &mdash; l'étape de génération domine généralement la latence ; la répartition exacte varie selon la configuration.</figcaption>
</figure>

Ces choix façonnent le produit ; ce n'est pas quelque chose à optimiser plus tard. Combien de contexte pouvez-vous vous permettre par appel ? Un modèle plus petit avec une meilleure recherche serait-il moins cher et suffisant ? Pouvez-vous mettre en cache les questions courantes ? Décidez-le pendant la conception, pas après que les finances ont lu la première facture.

## Il invente encore

La recherche réduit les hallucinations. Elle ne les élimine pas. Le modèle affirmera encore de temps en temps quelque chose que les sources n'appuient pas, ou fusionnera deux passages en une affirmation qu'aucun des deux ne fait.

Deux choses aident. Le faire citer : rattacher chaque affirmation à un passage que l'utilisateur peut ouvrir et vérifier, pour que le système soit auditable au lieu d'être une boîte noire. Et le laisser refuser : quand la recherche revient vide ou maigre, la bonne réponse est « je n'ai pas cette information », pas une supposition bien tournée. Un système qui sait quand ne rien dire vaut plus qu'un système qui a toujours quelque chose à dire.

## Ce que j'utilise vraiment

Restez simple au départ. Une recherche hybride et un reclassement battront un pipeline élaboré que vous ne pouvez pas déboguer. Construisez le jeu d'évaluation avant de régler quoi que ce soit. Mettez le contrôle d'accès dans la couche de recherche dès le premier commit plutôt qu'au dernier sprint. Faites citer leurs sources aux réponses, et laissez-les refuser. Et observez les vraies requêtes une fois en ligne, parce que les questions que les gens posent réellement remodèleront votre découpage et votre corpus plus que n'importe quelle planification en amont.

Rien de tout ça n'apparaît dans la démo, et tout ça, c'est le travail. La distance entre une démo de RAG et un système RAG auquel les gens confient du vrai travail, c'est toute la mission, et c'est la partie qui vaut la peine d'être payée.

Si vous avez une démo qui a épaté tout le monde puis s'est enlisée, [c'est l'écart que je comble.](/fr/#contact)
