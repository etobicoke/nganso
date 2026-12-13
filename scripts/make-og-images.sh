#!/usr/bin/env bash
#
# Make the link-preview images (1200x630 PNG) that WhatsApp, LinkedIn, Slack
# and others show when a page is shared. One per shareable page, written to
# public/og/<name>.png. Re-run after changing a title here:
#
#   ./scripts/make-og-images.sh
#
# Needs rsvg-convert (brew install librsvg). Uses IBM Plex Mono for the label
# and Helvetica Neue for the headline (Instrument Sans isn't installed locally).

set -euo pipefail
cd "$(dirname "$0")/.."
mkdir -p public/og/writing public/og/fr/writing public/og/de/writing

make() {
  local name="$1" label="$2" line1="$3" line2="$4"
  cat > "${TMPDIR:-/tmp}/og-${name//\//-}.svg" <<SVG
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="#ffffff"/>
  <rect x="0" y="0" width="1200" height="12" fill="#2547f4"/>
  <circle cx="88" cy="116" r="7" fill="#2547f4"/>
  <text x="108" y="123" font-family="IBM Plex Mono" font-size="24" fill="#4a525c" letter-spacing="1">${label}</text>
  <text x="80" y="300" font-family="Helvetica Neue" font-weight="bold" font-size="84" fill="#101418" letter-spacing="-3">${line1}</text>
  <text x="80" y="398" font-family="Helvetica Neue" font-weight="bold" font-size="84" fill="#2547f4" letter-spacing="-3">${line2}</text>
  <line x1="80" y1="500" x2="1120" y2="500" stroke="#e6e8eb" stroke-width="2"/>
  <text x="80" y="552" font-family="Helvetica Neue" font-weight="bold" font-size="30" fill="#101418">Gustave Nganso</text>
  <text x="1120" y="552" text-anchor="end" font-family="IBM Plex Mono" font-size="24" fill="#4a525c">nganso.com</text>
</svg>
SVG
  rsvg-convert -w 1200 -h 630 "${TMPDIR:-/tmp}/og-${name//\//-}.svg" -o "public/og/$name.png"
  rm "${TMPDIR:-/tmp}/og-${name//\//-}.svg"
  echo "  public/og/$name.png"
}

make home       "TORONTO · AI CONSULTANT"      "AI in your company."            "I'm on it."
make services   "HOW I WORK WITH COMPANIES"    "Embedded in your team."         "AI in production."
make work       "SELECTED WORK"                "Things I built"                 "that run."
make governance "SECURITY &amp; GOVERNANCE"    "Built for the boring parts"     "from the first commit."
make experience "EXPERIENCE"                   "Nearly 20 years of"             "production systems."
make contact    "CONTACT"                      "Ready to put AI to work?"       "Tell me what you're building."
make readiness  "FREE · ABOUT 5 MINUTES"       "Is your company ready"          "for AI in production?"
make writing    "WRITING"                      "Field notes"                    "from production."

# Projects (/work/<id>)
make olotalk              "SELECTED WORK · OLOTALK"      "An AI assistant that"        "answers from your content."
make oloproof             "SELECTED WORK · OLOPROOF"     "Did the change actually"     "make it better?"
make oloform              "SELECTED WORK · OLOFORM"      "Workflow apps from"          "plain language."
make oloskill             "SELECTED WORK · OLOSKILL"     "AI training, so teams"       "can run what gets built."
make olosafe              "SELECTED WORK · OLOSAFE"      "Your data."                  "One home."
make risk-explorer        "SELECTED WORK · RBC"          "Risk Explorer:"              "tracing risk across data."
make cloud-migration-diff "SELECTED WORK · BMO"          "Cloud Migration Diff:"       "config reviews, readable."

# French (public/og/fr/…) — neutral international French, "IA".
make fr/home       "TORONTO · CONSULTANT EN IA"   "L’IA dans votre entreprise."   "Je m’en occupe."
make fr/services   "MA FAÇON DE TRAVAILLER"       "Intégré à votre équipe."       "L’IA en production."
make fr/work       "RÉALISATIONS"                 "Des choses construites"        "qui tournent."
make fr/governance "SÉCURITÉ ET GOUVERNANCE"      "Pensé pour l’essentiel"        "dès le premier commit."
make fr/experience "PARCOURS"                     "Près de 20 ans de"             "systèmes en production."
make fr/contact    "CONTACT"                      "Prêt pour l’IA ?" "Parlez-moi de votre projet."
make fr/readiness  "GRATUIT · ENVIRON 5 MINUTES"  "Votre entreprise est-elle"     "prête pour l’IA ?"
make fr/writing    "ARTICLES"                     "Notes de terrain,"             "tirées de la production."
make fr/olotalk              "RÉALISATIONS · OLOTALK"   "Un assistant IA qui répond"   "à partir de votre contenu."
make fr/oloproof             "RÉALISATIONS · OLOPROOF"  "Le changement a-t-il"         "vraiment aidé ?"
make fr/oloform              "RÉALISATIONS · OLOFORM"   "Des applications métier"      "en langage courant."
make fr/oloskill             "RÉALISATIONS · OLOSKILL"  "La formation IA"              "pour vos équipes."
make fr/olosafe              "RÉALISATIONS · OLOSAFE"   "Vos données."                 "Un seul endroit."
make fr/risk-explorer        "RÉALISATIONS · RBC"       "Risk Explorer :"              "le risque, relié."
make fr/cloud-migration-diff "RÉALISATIONS · BMO"       "Cloud Migration Diff :"       "des configs lisibles."

# German (public/og/de/…) — Sie, "KI".
make de/home       "TORONTO · KI-BERATER"         "KI in Ihrem Unternehmen."      "Ich kümmere mich darum."
make de/services   "WIE ICH ARBEITE"              "Eingebettet in Ihr Team."      "KI in Produktion."
make de/work       "AUSGEWÄHLTE PROJEKTE"         "Dinge, die ich gebaut habe"    "und die laufen."
make de/governance "SICHERHEIT UND GOVERNANCE"    "Für die unbequemen Teile"     "ab dem ersten Commit."
make de/experience "ERFAHRUNG"                    "Fast 20 Jahre"                 "Produktionssysteme."
make de/contact    "KONTAKT"                      "Bereit für KI?" "Erzählen Sie mir davon."
make de/readiness  "KOSTENLOS · ETWA 5 MINUTEN"   "Ist Ihr Unternehmen bereit"    "für KI in Produktion?"
make de/writing    "ARTIKEL"                      "Notizen"                       "aus der Produktion."
make de/olotalk              "PROJEKTE · OLOTALK"       "Ein KI-Assistent, der aus"    "Ihren Inhalten antwortet."
make de/oloproof             "PROJEKTE · OLOPROOF"      "Hat die Änderung es"          "wirklich verbessert?"
make de/oloform              "PROJEKTE · OLOFORM"       "Prozess-Apps"                 "aus Alltagssprache."
make de/oloskill             "PROJEKTE · OLOSKILL"      "KI-Schulungen, damit Teams"   "betreiben, was gebaut wird."
make de/olosafe              "PROJEKTE · OLOSAFE"       "Ihre Daten."                  "Ein Zuhause."
make de/risk-explorer        "PROJEKTE · RBC"           "Risk Explorer:"               "Risiken im Zusammenhang."
make de/cloud-migration-diff "PROJEKTE · BMO"           "Cloud Migration Diff:"        "lesbare Konfigurationen."

# Blog posts: public/og[/fr|/de]/writing/<slug>.png, two short lines each.
make writing/demo-to-production    "ESSAY · 2026"   "The gap between"            "an AI demo and production."
make writing/rag-in-production     "ESSAY · 2026"   "RAG in production:"         "what demos don't tell you."
make fr/writing/demo-to-production "ESSAI · 2026"   "L’écart entre une démo"     "d’IA et la production."
make fr/writing/rag-in-production  "ESSAI · 2026"   "Le RAG en production :"     "ce que les démos taisent."
make de/writing/demo-to-production "ESSAY · 2026"   "Die Lücke zwischen"         "KI-Demo und Produktion."
make de/writing/rag-in-production  "ESSAY · 2026"   "RAG in Produktion:"         "Was Demos verschweigen."
make writing/ai-code-quality       "ESSAY · 2026"   "AI didn’t make code hard."  "Code was already hard."
make fr/writing/ai-code-quality    "ESSAI · 2026"   "Le code était difficile"    "bien avant l’IA."
make de/writing/ai-code-quality    "ESSAY · 2026"   "Code war schon schwer,"     "lange vor der KI."
