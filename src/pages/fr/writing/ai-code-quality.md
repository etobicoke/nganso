---
layout: ../../../layouts/WritingLayout.astro
title: "L'IA n'a pas rendu le code difficile à comprendre. Il l'était déjà."
description: "Les développeurs disent que le code écrit par l'IA est difficile à suivre. Ils ont raison. Mais l'IA a appris de notre code, et le code a toujours été difficile. Ce qui a changé, c'est la vitesse à laquelle il arrive."
date: 2026-12-13
dateLabel: "2026 · 12"
lang: fr
slug: ai-code-quality
---

Presque toutes les équipes de développement avec lesquelles je travaille ont la même plainte : le code écrit par l'IA est difficile à comprendre. Il tourne, les tests passent, et trois semaines plus tard quelqu'un doit le modifier et passe un après-midi à comprendre ce qu'il fait et pourquoi.

La plainte est fondée. J'ai eu ces après-midi, moi aussi. Mais je pense qu'elle accuse la mauvaise chose, et accuser la mauvaise chose mène les équipes vers la mauvaise solution.

## L'IA a appris de nous

Les assistants de code ont appris à écrire du code en lisant d'énormes quantités de code écrit par des gens : projets publics, bibliothèques open source, tutoriels, réponses de forums, et le projet perso que quelqu'un a abandonné il y a des années.

Pensez au code dont vous avez hérité au cours de votre carrière. Quelle part était facile à comprendre ? J'ai travaillé dans la banque, les télécoms et les médias pendant près de vingt ans, et ma réponse honnête est : pas grand-chose. La plupart du code est écrit dans l'urgence, par quelqu'un qui comprenait le problème cette semaine-là, pour un lecteur censé le comprendre aussi. Les commentaires décrivent ce que faisait le code deux réécritures plus tôt. La partie astucieuse n'a aucune explication, parce qu'elle semblait évidente sur le moment.

C'est de ça que l'IA a appris. Quand elle écrit une fonction qui marche mais qui est difficile à suivre, elle n'invente pas un nouveau type de mauvais code. Elle répète celui que nous avons toujours écrit, simplement plus vite et en plus grande quantité. Et si cela vous surprend, c'est peut-être parce que vous lisez surtout votre propre code, qui paraît toujours plus clair à la personne qui l'a écrit.

## Le code est difficile parce que le problème est difficile

Le deuxième point compte davantage. Le code a toujours été difficile à comprendre, et pas surtout parce que les programmeurs sont négligents.

Il y a des décennies, l'informaticien Fred Brooks a séparé la complexité en deux types. Une partie, on se l'impose soi-même : outils maladroits, mauvais noms, couches dont personne n'avait besoin. Il l'a appelée complexité accidentelle. Le reste vient du problème lui-même, et il l'a appelé complexité essentielle. Un système de paiement est difficile à lire parce que les paiements sont difficiles : devises, nouvelles tentatives, remboursements partiels, règles antifraude, et ce que le régulateur pense de tout ça. Un système de permissions est difficile à lire parce que « qui peut voir quoi » est vraiment compliqué dans n'importe quelle vraie entreprise.

Faire écrire le code par une IA ne change pas la partie essentielle. Les règles métier sont tout aussi embrouillées, quelle que soit la personne ou la machine qui les tape. Au contraire, l'IA est douée pour retirer la complexité qu'on s'impose : elle écrit le code de mise en place répétitif, les branchements et les tests que vous auriez peut-être sautés. Ce qui reste, c'est la partie à laquelle vous devez vraiment réfléchir. C'est la partie difficile, et elle allait toujours être difficile à lire.

Alors quand quelqu'un dit « le code de l'IA est difficile à comprendre », il veut dire en partie « ce problème est difficile à comprendre ». Aucun générateur de code ne réglera ça.

## Ce qui a vraiment changé

Cela ne veut pas dire que rien n'a changé. Trois choses ont changé, et c'est là le vrai problème.

**Le volume.** Les développeurs écrivaient du code à peu près à la vitesse à laquelle ils pouvaient le comprendre. Ce n'est plus le cas. Un agent d'IA peut produire une journée de modifications en quelques minutes, mais personne ne lit plus vite qu'avant. L'écart entre le code écrit et le code compris est nouveau, et il grandit chaque semaine.

**Personne n'a eu besoin de le comprendre pour l'écrire.** Quand un collègue écrivait quelque chose de confus, vous pouviez lui demander pourquoi. Le raisonnement existait quelque part, même s'il n'était pas dans le code. Avec du code écrit par l'IA, il n'y a peut-être aucun raisonnement à retrouver. La personne qui l'a accepté sait peut-être seulement que les tests passaient.

**La relecture est devenue le goulot d'étranglement.** Lire du code a toujours été plus difficile que d'en écrire. Aujourd'hui, l'essentiel du travail, c'est la lecture, et les équipes n'ont changé ni leur façon de relire, ni la taille de chaque modification, ni qui est responsable de ce qui est accepté.

C'est ça, le vrai problème. Je l'appellerais une dette de compréhension, pas un problème de qualité du code. Le code n'est pas particulièrement mauvais. Il arrive simplement plus vite que quiconque ne peut l'assimiler.

## Ce que je conseille aux équipes

La réponse n'est pas d'arrêter d'utiliser ces outils, ni d'attendre une IA qui écrive du beau code. C'est de refaire de la compréhension une partie du travail.

- **Qui accepte le code en est responsable.** Si vous ne pouvez pas l'expliquer pendant la relecture, il n'est pas prêt, exactement comme si un collègue l'avait écrit.
- **Gardez les modifications petites.** Un agent d'IA produira volontiers une modification de mille lignes. Personne ne relit bien mille lignes. Demandez-la en morceaux que vous pouvez vraiment lire.
- **Écrivez d'abord ce que vous voulez.** Quelques lignes sur ce que la modification doit faire, et pourquoi, donnent à l'IA une cible plus claire et donnent au prochain lecteur l'explication que le code ne donnera pas.
- **Servez-vous de l'IA pour expliquer, pas seulement pour écrire.** Demandez-lui de parcourir la modification, de lister ce qu'elle a supposé et d'écrire des tests pour les cas délicats. Puis vérifiez que son explication correspond au code.
- **Nettoyez le code qu'elle imite.** Les agents d'IA imitent le code qui les entoure. Un projet aux noms clairs, aux habitudes cohérentes et avec quelques bons exemples obtient de meilleurs résultats qu'un projet plein d'exceptions. C'était déjà un bon conseil. Maintenant, il rapporte deux fois.

Rien de tout ça n'est nouveau. C'est ce que les bonnes équipes ont toujours dû faire, simplement avec beaucoup plus de code qui arrive.

## La partie difficile reste

Le logiciel est difficile parce qu'il transforme des règles réelles et désordonnées en instructions exactes, et quelqu'un doit comprendre les deux. L'IA change qui tape les instructions, et à quelle vitesse. Elle ne change pas la nature du métier. Les équipes que je vois réussir avec ces outils n'attendent pas un code plus propre. Elles ont décidé que comprendre le code reste leur travail, et elles ont organisé leur travail en conséquence.

Si votre équipe livre du code plus vite qu'elle ne peut le comprendre, cela se règle. C'est aussi une grande partie de ce sur quoi je forme les équipes. [Dites-moi ce qui vous bloque.](/fr/#contact)
