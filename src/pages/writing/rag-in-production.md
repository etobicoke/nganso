---
layout: ../../layouts/WritingLayout.astro
title: "RAG in production: what the demos don't tell you"
description: "A demo of an AI that answers from your documents takes an afternoon. A version real users can trust is a different project. Here's what goes wrong in between."
date: 2026-02-15
dateLabel: "2026 · 02"
---

RAG stands for retrieval-augmented generation. In plain terms: before the AI answers a question, it first looks up the relevant passages in your documents, then answers from those. It makes the easiest impressive demo in AI. Give a model some documents, ask a question, and it answers and shows its sources. You can build that in an afternoon, and everyone in the room will be impressed.

Then real users try it on real documents, and it starts to fall apart in ways the demo never showed. None of the problems below are unusual. They just don't fit in a five-minute demo, so nobody shows them to you. This is the list I wish I'd had the first time.

<figure style="margin: 2.4em 0; text-align: center;">
<svg viewBox="0 0 360 652" role="img" aria-label="How a RAG system works in production. Your documents are cut into pieces and put into a search index that is kept up to date. For each question: the question, a permission check for that user, a search that finds and re-sorts passages, the AI writing an answer, then an answer with sources. Tests and monitoring check the answers." style="width: 100%; max-width: 430px; height: auto; display: block; margin: 0 auto;">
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
<text x="30" y="16" class="lbl">PREPARE · done ahead, kept up to date</text>
<rect class="b" x="30" y="30" width="300" height="46" rx="8"/>
<text x="180" y="51" text-anchor="middle" class="t">Your documents</text>
<text x="180" y="67" text-anchor="middle" class="s">the real documents — messy, duplicated, changing</text>
<line class="cxn" x1="180" y1="76" x2="180" y2="96" marker-end="url(#ah)"/>
<text x="192" y="90" class="lbl">cut · index</text>
<rect class="b" x="30" y="98" width="300" height="52" rx="8"/>
<text x="180" y="119" text-anchor="middle" class="t">Search index</text>
<text x="180" y="136" text-anchor="middle" class="s">by meaning, plus exact words like IDs</text>
<text x="180" y="168" text-anchor="middle" class="note">kept up to date · redo only what changed</text>
<line x1="30" y1="186" x2="330" y2="186" stroke="#e6e8eb" stroke-width="1"/>
<text x="30" y="202" class="lbl">ANSWER · for each question and user</text>
<rect class="b" x="30" y="214" width="300" height="44" rx="8"/>
<text x="180" y="235" text-anchor="middle" class="t">Question</text>
<text x="180" y="250" text-anchor="middle" class="s">in the user's own words</text>
<line class="cxn" x1="180" y1="258" x2="180" y2="276" marker-end="url(#ah)"/>
<rect class="ba" x="30" y="278" width="300" height="52" rx="8"/>
<text x="180" y="299" text-anchor="middle" class="ta">Permission check</text>
<text x="180" y="316" text-anchor="middle" class="s">only what this user may see, checked first</text>
<line class="cxn" x1="180" y1="330" x2="180" y2="348" marker-end="url(#ah)"/>
<rect class="ba" x="30" y="350" width="300" height="52" rx="8"/>
<text x="180" y="371" text-anchor="middle" class="ta">Find + re-sort</text>
<text x="180" y="388" text-anchor="middle" class="s">search wide, then keep the best matches</text>
<line class="cxn" x1="180" y1="402" x2="180" y2="420" marker-end="url(#ah)"/>
<rect class="b" x="30" y="422" width="300" height="44" rx="8"/>
<text x="180" y="443" text-anchor="middle" class="t">Write the answer (AI)</text>
<text x="180" y="458" text-anchor="middle" class="s">using only the passages found</text>
<line class="cxn" x1="180" y1="466" x2="180" y2="488" marker-end="url(#ah)"/>
<rect class="ba" x="30" y="490" width="300" height="52" rx="8"/>
<text x="180" y="511" text-anchor="middle" class="ta">Answer with sources</text>
<text x="180" y="528" text-anchor="middle" class="s">shows sources · says so when it doesn't know</text>
<line class="cxnd" x1="180" y1="542" x2="180" y2="580" marker-end="url(#aha)"/>
<text x="192" y="566" class="note">checks</text>
<rect class="ba" x="30" y="582" width="300" height="48" rx="8"/>
<text x="180" y="603" text-anchor="middle" class="ta">Tests + monitoring</text>
<text x="180" y="620" text-anchor="middle" class="s">compare to known answers · watch for slips</text>
</svg>
<figcaption style="font-family: var(--mono); font-size: var(--fs-small); color: var(--gray); line-height: 1.55; margin-top: 16px; max-width: 430px; margin-left: auto; margin-right: auto;">How a RAG system works in production. The parts in blue — the permission check, re-sorting, showing sources, and tests — are what a five-minute demo skips, and where most of the real work is.</figcaption>
</figure>

## The demo is a rigged sample

A demo uses a few clean documents you chose, questions you chose, and one user: you. Real use means thousands of documents you didn't choose, questions from people who don't know your internal jargon, and near-copies of the same file that quietly disagree with each other. The model is rarely the risky part. The risk is in what you feed it.

So when someone shows me a RAG demo, I don't ask about the model. I ask how many documents there are, how messy they are, who will actually ask the questions, and what should happen when the answer isn't in the documents at all. That's the real project, and the demo skips it.

## Finding the right passages decides everything

If the lookup step hands the model the wrong passages, no clever prompt will save the answer. Most of the real work is here, and demos give it the least attention.

The first thing to get wrong is how you cut documents into pieces (people call this chunking). Cut them too small and a passage loses the context it needs. Cut them too big and the one useful sentence gets lost in noise, and you pay for all the extra text. There's no setting that's right for everyone. It depends on your documents, so a recipe copied from a blog post won't necessarily work on yours.

Search by meaning alone is also weaker than demos suggest. It's good at finding text that means roughly the same thing. It's bad at exact matches: part numbers, error codes, names, dates. What usually works is to run a keyword search alongside the meaning-based search, combine the results, and then have a second model re-sort them by how well each one actually answers the question (this is called re-ranking). Searching wide and then re-ranking improves quality more than switching to a fancier model.

<figure style="margin: 2.4em 0; text-align: center;">
<svg viewBox="0 0 360 176" role="img" aria-label="Illustrative bar chart: search quality is lowest when searching by meaning only, higher when adding keyword search, and highest when the results are also re-sorted." style="width: 100%; max-width: 400px; height: auto; display: block; margin: 0 auto;">
<text x="30" y="14" font-family="'Instrument Sans',system-ui,sans-serif" font-size="13" font-weight="600" fill="#101418">Search quality</text>
<line x1="30" y1="30" x2="30" y2="168" stroke="#e6e8eb" stroke-width="1"/>
<text x="34" y="42" font-family="'Instrument Sans',system-ui,sans-serif" font-size="12" fill="#4a525c">Meaning only</text>
<rect x="30" y="48" width="120" height="16" rx="2" fill="#d3d7dd"/>
<text x="34" y="92" font-family="'Instrument Sans',system-ui,sans-serif" font-size="12" fill="#4a525c">Meaning + keywords</text>
<rect x="30" y="98" width="190" height="16" rx="2" fill="#9aa1ab"/>
<text x="34" y="142" font-family="'Instrument Sans',system-ui,sans-serif" font-size="12" font-weight="600" fill="#101418">Meaning + keywords + re-sort</text>
<rect x="30" y="148" width="258" height="16" rx="2" fill="#2547f4"/>
</svg>
<figcaption style="font-family: var(--mono); font-size: var(--fs-small); color: var(--gray); line-height: 1.55; margin-top: 14px; max-width: 400px; margin-left: auto; margin-right: auto;">Illustrative &mdash; the general shape, not measured numbers. Adding keyword search and re-sorting helps more than switching to a fancier model.</figcaption>
</figure>

## The documents change the day after

A demo loads its documents once. Real documents change. Policies get updated, prices move, old versions get deleted. If your system doesn't keep up, it will confidently quote last quarter's answer, and it will look just as convincing as the right one.

So keeping the index up to date is real engineering work, not cleanup for later. You need to notice when a source changed, reprocess only what changed, and remove what's gone. Plan for this early. Adding it to a system that assumed the documents never change is painful.

## Permissions belong in the lookup step

This is the one that gets people fired, so I'll be blunt. If some users may see documents that others may not, the check has to happen when passages are looked up, for each user, before anything reaches the model. Searching everything and asking the AI to keep a secret does not work. Tell the model to ignore a confidential passage and it will still happily summarize it.

If you add permissions at the end, what you've built is a data leak with a chat box on top. Every piece of every document needs to carry who can see it, and every question has to be filtered by who is asking before the search runs.

## Without tests, you're guessing

The uncomfortable truth: without a way to measure answers (people call these evals), you can't tell whether a change made things better or worse. You'll tweak a prompt, try a few questions, decide it feels better, and ship something worse that you won't notice for a month.

You need a real test set: questions with known good answers, taken from how people actually use the system, and a way to score new answers against them without checking each one by hand. It doesn't have to be fancy. A hundred typical questions and an honest scoring guide already beat going on gut feeling. Build it early, because every other choice (how you cut documents, how you re-rank, which model you use) is a guess until you can measure it.

## Speed and cost are product decisions

Look up, re-sort, then write the answer: every step costs time and money. The demo doesn't notice because it runs once. A real system runs all day, and users feel every extra second.

<figure style="margin: 2.4em 0; text-align: center;">
<svg viewBox="0 0 360 96" role="img" aria-label="Illustrative bar showing how the waiting time for one question splits between search, re-sort and writing the answer, with writing the answer taking the largest share." style="width: 100%; max-width: 400px; height: auto; display: block; margin: 0 auto;">
<text x="30" y="14" font-family="'Instrument Sans',system-ui,sans-serif" font-size="13" font-weight="600" fill="#101418">Where the waiting time goes</text>
<rect x="30" y="32" width="54" height="30" fill="#d3d7dd"/>
<rect x="84" y="32" width="66" height="30" fill="#9aa1ab"/>
<rect x="150" y="32" width="180" height="30" fill="#2547f4"/>
<line x1="84" y1="32" x2="84" y2="62" stroke="#ffffff" stroke-width="1.5"/>
<line x1="150" y1="32" x2="150" y2="62" stroke="#ffffff" stroke-width="1.5"/>
<text x="57" y="80" text-anchor="middle" font-family="'IBM Plex Mono',ui-monospace,monospace" font-size="10.5" fill="#4a525c">search</text>
<text x="117" y="80" text-anchor="middle" font-family="'IBM Plex Mono',ui-monospace,monospace" font-size="10.5" fill="#4a525c">re-sort</text>
<text x="240" y="80" text-anchor="middle" font-family="'IBM Plex Mono',ui-monospace,monospace" font-size="10.5" fill="#4a525c">write answer (AI)</text>
</svg>
<figcaption style="font-family: var(--mono); font-size: var(--fs-small); color: var(--gray); line-height: 1.55; margin-top: 14px; max-width: 400px; margin-left: auto; margin-right: auto;">Illustrative &mdash; writing the answer usually takes the most time; the exact split depends on the setup.</figcaption>
</figure>

These choices shape the product. They aren't something to fix later. How much text can you afford to send per question? Would a smaller model with better lookup be cheaper and good enough? Can you reuse answers to common questions? Decide while you design, not after finance sees the first bill.

## It still makes things up

Looking things up first reduces made-up answers. It doesn't remove them. The model will still sometimes claim something the sources don't say, or blend two passages into a claim neither of them makes.

Two things help. Make it cite its sources: link each claim to a passage the user can open and check, so people can verify the answer instead of trusting a black box. And let it say no: when the lookup finds nothing useful, the right answer is "I don't have that," not a smooth guess. A system that knows when to stay quiet is worth more than one that always has an answer.

## What I actually do

Keep it simple at the start. Keyword plus meaning search with a re-ranker will beat a complicated setup you can't debug. Build the test set before you tune anything. Put access control in the lookup step from day one, not in the last sprint. Make answers cite their sources, and let them refuse. And once you're live, read the real questions people ask, because they will change how you cut and organize your documents more than any planning up front.

None of this shows up in the demo, and all of it is the job. The distance between a RAG demo and a system people trust with real work is the whole project, and it's the part worth paying for.

If you have a demo that impressed everyone and then stalled, [that's the gap I close.](/#contact)
