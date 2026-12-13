// Interface text for the writing index and post pages, per language.
// The posts themselves are markdown under src/pages/writing (English),
// src/pages/fr/writing and src/pages/de/writing, with `lang` and `slug` in
// their frontmatter. A translated post keeps the English post's slug.
import type { Lang } from "./home";

export const WRITING: Record<Lang, {
  title: string; heading: string; intro: string; description: string;
  read: string; empty: string; all: string; home: string; contact: string;
}> = {
  en: {
    title: "Writing",
    heading: "Notes from the field",
    intro: "Short, opinionated pieces on getting AI from &ldquo;we should be using this&rdquo; to something running in production. New posts land here first — no newsletter, no popups.",
    description: "Notes from Gustave Nganso on shipping AI in production — retrieval, evals, and what the demos leave out.",
    read: "Read →", empty: "Nothing published yet. Soon.",
    all: "← All writing", home: "Home", contact: "Get in touch",
  },
  fr: {
    title: "Articles",
    heading: "Notes de terrain",
    intro: "Des textes courts et engagés sur le passage de «&nbsp;il faudrait qu’on utilise l’IA&nbsp;» à quelque chose qui tourne en production. Les nouveaux articles paraissent ici en premier — pas d’infolettre, pas de fenêtres surgissantes.",
    description: "Notes de Gustave Nganso sur la mise en production de l’IA — recherche documentaire, évaluation et ce que les démos passent sous silence.",
    read: "Lire →", empty: "Rien de publié pour l’instant. Bientôt.",
    all: "← Tous les articles", home: "Accueil", contact: "Me contacter",
  },
  de: {
    title: "Artikel",
    heading: "Notizen aus der Praxis",
    intro: "Kurze, pointierte Texte darüber, wie KI von „Wir sollten das einsetzen“ zu etwas wird, das in Produktion läuft. Neue Artikel erscheinen zuerst hier — kein Newsletter, keine Pop-ups.",
    description: "Notizen von Gustave Nganso zu KI in Produktion — Retrieval, Evaluierung und was die Demos verschweigen.",
    read: "Lesen →", empty: "Noch nichts veröffentlicht. Bald.",
    all: "← Alle Artikel", home: "Startseite", contact: "Kontakt",
  },
};
