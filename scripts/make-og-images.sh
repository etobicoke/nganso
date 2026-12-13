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
mkdir -p public/og

make() {
  local name="$1" label="$2" line1="$3" line2="$4"
  cat > "${TMPDIR:-/tmp}/og-$name.svg" <<SVG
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
  rsvg-convert -w 1200 -h 630 "${TMPDIR:-/tmp}/og-$name.svg" -o "public/og/$name.png"
  rm "${TMPDIR:-/tmp}/og-$name.svg"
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
