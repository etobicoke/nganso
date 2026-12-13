---
layout: ../../../layouts/WritingLayout.astro
title: "Le RAG en production : ce que les démos ne vous disent pas"
description: "Une démo d'IA qui répond à partir de vos documents se monte en un après-midi. Une version à laquelle de vrais utilisateurs peuvent faire confiance est un autre projet. Voici ce qui se passe mal entre les deux."
date: 2026-02-15
dateLabel: "2026 · 02"
lang: fr
slug: rag-in-production
---

RAG signifie « retrieval-augmented generation », en français génération augmentée par la recherche. Concrètement : avant de répondre à une question, l'IA cherche d'abord les passages utiles dans vos documents, puis répond à partir de ceux-ci. C'est la démo impressionnante la plus facile de l'IA. Donnez quelques documents à un modèle, posez une question, et il répond en montrant ses sources. Vous pouvez construire ça en un après-midi, et toute la salle sera impressionnée.

Puis de vrais utilisateurs l'essaient sur de vrais documents, et tout commence à se défaire d'une façon que la démo n'a jamais montrée. Aucun des problèmes ci-dessous n'est rare. Ils ne tiennent simplement pas dans une démo de cinq minutes, alors personne ne vous les montre. C'est la liste que j'aurais aimé avoir la première fois.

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

Une démo utilise quelques documents propres que vous avez choisis, des questions que vous avez choisies, et un seul utilisateur : vous. L'usage réel, ce sont des milliers de documents que vous n'avez pas choisis, des questions de gens qui ne connaissent pas votre jargon interne, et des copies presque identiques du même fichier qui se contredisent sans bruit. Le modèle est rarement la partie risquée. Le risque, c'est ce que vous lui donnez.

Alors quand quelqu'un me montre une démo de RAG, je ne pose pas de questions sur le modèle. Je demande combien il y a de documents, à quel point ils sont en désordre, qui va vraiment poser les questions, et ce qui doit se passer quand la réponse n'est pas du tout dans les documents. C'est ça, le vrai projet, et la démo le saute.

## Trouver les bons passages décide de tout

Si l'étape de recherche donne au modèle les mauvais passages, aucun prompt astucieux ne sauvera la réponse. L'essentiel du vrai travail est ici, et c'est ce à quoi les démos font le moins attention.

La première chose à rater, c'est la façon de couper les documents en morceaux (on appelle cela le découpage, ou chunking). Coupez trop petit, et un passage perd le contexte dont il a besoin. Coupez trop grand, et la seule phrase utile se perd dans le bruit, et vous payez pour tout le texte en trop. Aucun réglage ne convient à tout le monde. Cela dépend de vos documents, donc une recette copiée dans un article de blog ne marchera pas forcément sur les vôtres.

La recherche par le sens seule est aussi plus faible que les démos le laissent croire. Elle est bonne pour trouver un texte qui veut dire à peu près la même chose. Elle est mauvaise pour les correspondances exactes : numéros de pièces, codes d'erreur, noms, dates. Ce qui marche en général, c'est de lancer une recherche par mots-clés à côté de la recherche par le sens, de combiner les résultats, puis de demander à un second modèle de les trier à nouveau selon la façon dont chacun répond vraiment à la question (on appelle cela le reclassement, ou re-ranking). Chercher large puis reclasser améliore plus la qualité que de passer à un modèle plus sophistiqué.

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

## Les documents changent dès le lendemain

Une démo charge ses documents une fois. Les vrais documents changent. Les règles internes sont mises à jour, les prix bougent, les anciennes versions sont supprimées. Si votre système ne suit pas, il citera avec assurance la réponse du trimestre dernier, et elle aura l'air tout aussi convaincante que la bonne.

Tenir l'index à jour est donc un vrai travail d'ingénierie, pas un ménage pour plus tard. Il faut repérer quand une source a changé, retraiter seulement ce qui a changé, et retirer ce qui a disparu. Prévoyez-le tôt. L'ajouter à un système qui supposait que les documents ne changent jamais est pénible.

## Les permissions ont leur place dans l'étape de recherche

C'est celui-là qui fait perdre leur emploi à des gens, alors je vais être direct. Si certains utilisateurs peuvent voir des documents que d'autres ne peuvent pas voir, la vérification doit se faire au moment où les passages sont cherchés, pour chaque utilisateur, avant que quoi que ce soit n'atteigne le modèle. Chercher partout et demander à l'IA de garder un secret ne marche pas. Dites au modèle d'ignorer un passage confidentiel, et il le résumera quand même de bon cœur.

Si vous ajoutez les permissions à la fin, vous avez construit une fuite de données avec une fenêtre de chat par-dessus. Chaque morceau de chaque document doit indiquer qui peut le voir, et chaque question doit être filtrée selon la personne qui la pose avant que la recherche ne commence.

## Sans tests, vous devinez

La vérité qui dérange : sans moyen de mesurer les réponses (on parle d'évaluations, ou « evals »), vous ne pouvez pas savoir si un changement a amélioré ou empiré les choses. Vous retoucherez un prompt, essaierez quelques questions, déciderez que ça semble mieux, et livrerez quelque chose de pire que vous ne remarquerez pas avant un mois.

Il vous faut un vrai jeu de tests : des questions dont on connaît les bonnes réponses, tirées de la façon dont les gens utilisent vraiment le système, et un moyen de noter les nouvelles réponses par rapport à elles sans vérifier chacune à la main. Pas besoin que ce soit sophistiqué. Une centaine de questions typiques et une grille de notation honnête valent déjà mieux que l'intuition. Construisez-le tôt, parce que tous les autres choix (comment couper les documents, comment reclasser, quel modèle utiliser) restent des suppositions tant que vous ne pouvez pas les mesurer.

## La vitesse et le coût sont des décisions produit

Chercher, trier à nouveau, puis écrire la réponse : chaque étape coûte du temps et de l'argent. La démo ne le remarque pas parce qu'elle ne tourne qu'une fois. Un vrai système tourne toute la journée, et les utilisateurs sentent chaque seconde de trop.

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

Ces choix façonnent le produit. Ce n'est pas quelque chose à régler plus tard. Combien de texte pouvez-vous vous permettre d'envoyer par question ? Un modèle plus petit avec une meilleure recherche serait-il moins cher et suffisant ? Pouvez-vous réutiliser les réponses aux questions fréquentes ? Décidez-le pendant la conception, pas après que le service financier a vu la première facture.

## Il invente encore

Chercher d'abord réduit les réponses inventées. Cela ne les supprime pas. Le modèle affirmera encore parfois quelque chose que les sources ne disent pas, ou mélangera deux passages en une affirmation qu'aucun des deux ne fait.

Deux choses aident. Faites-lui citer ses sources : reliez chaque affirmation à un passage que l'utilisateur peut ouvrir et vérifier, pour que les gens puissent contrôler la réponse au lieu de faire confiance à une boîte noire. Et laissez-le dire non : quand la recherche ne trouve rien d'utile, la bonne réponse est « je n'ai pas cette information », pas une supposition bien tournée. Un système qui sait quand se taire vaut plus qu'un système qui a toujours une réponse.

## Ce que je fais vraiment

Restez simple au départ. Une recherche par mots-clés et par le sens, avec un reclassement, battra un montage compliqué que vous ne pouvez pas déboguer. Construisez le jeu de tests avant de régler quoi que ce soit. Placez le contrôle d'accès dans l'étape de recherche dès le premier jour, pas au dernier sprint. Faites citer leurs sources aux réponses, et laissez-les refuser. Et une fois en ligne, lisez les vraies questions que les gens posent, parce qu'elles changeront votre façon de couper et d'organiser vos documents plus que n'importe quelle planification préalable.

Rien de tout ça n'apparaît dans la démo, et tout ça, c'est le travail. La distance entre une démo de RAG et un système auquel les gens confient du vrai travail, c'est tout le projet, et c'est la partie qui vaut la peine d'être payée.

Si vous avez une démo qui a impressionné tout le monde puis s'est enlisée, [c'est l'écart que je comble.](/fr/#contact)
