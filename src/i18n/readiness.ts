// Readiness check copy: interface text and the question, fix and step tables.
// One object per language with the same shape; English is the reference.
// Scores, option order, ids and fix keys must stay identical across
// languages: answer codes in shared links and saved results depend on them.
// The scoring itself lives in components/Readiness.astro.

export const en = {
  meta: {
    title: "AI readiness check · Gustave Nganso",
    description: "Fifteen questions about your use case, data, governance, team and measurement. An honest read on whether your company is ready for AI in production, and what to fix first.",
  },
  nav: { primary: "Primary", work: "Work", writing: "Writing", cta: "Get in touch", language: "Language" },
  intro: {
    eyebrow: "Free · 15 questions · about 5 minutes",
    title: "Is your company ready for AI in production?",
    lead: "The questions I ask in a first meeting, before anyone writes code. You get a score for each area, the three things to fix first, and a suggested first step. &ldquo;I don&rsquo;t know&rdquo; is always an answer &mdash; and a useful one.",
    areasAria: "Areas covered",
    start: "Start the check &rarr;",
    seeLast: "See my last result",
    noscript: "The check needs JavaScript &mdash; or just tell me about your project &rarr;",
    fine: "Nothing is sent anywhere. Your answers stay in this browser, so you can come back and compare.",
  },
  question: { hint: "Tip: press the number keys to answer.", back: "&larr; Back" },
  result: {
    shared: "You&rsquo;re viewing a shared result.",
    takeYourself: "Take the check yourself &rarr;",
    eyebrow: "Your result",
    outOf: "out of 100",
    byArea: "By area",
    legend: "The thin mark shows your last result.",
    fixFirst: "Fix these first",
    firstStep: "Suggested first step",
    talk: "Talk this through with me &rarr;",
    share: "Copy a link to this result",
    print: "Print or save as PDF",
    restart: "Retake the check",
    fine: "A rough guide from fifteen answers, not an audit. The link carries your answers in the address itself; it is never sent to this site. Results are saved in this browser so you can compare next time.",
    forget: "Forget my saved results",
  },
  // Strings used by the script. {placeholders} are filled in there.
  js: {
    unknown: "I don’t know",
    retake: "Retake the check →",
    lastTime: "Last time ({date}) you scored {pct} out of 100. Retake it to see what changed.",
    count: "{n} of {total}",
    since: "since {date}",
    barAria: "{name}: {got} of {max} points",
    copied: "Link copied. Anyone with it sees this result.",
    cleared: "Saved results cleared from this browser.",
    unknownOne: "You answered “I don’t know” to 1 question. Finding that answer is a cheap first task: {list}",
    unknownMany: "You answered “I don’t know” to {n} questions. Finding those answers is a cheap first task: {list}",
    summary: "Readiness check: {pct}/100, {verdict}. {areas}.",
    labels: { ready: "Ready", needsWork: "Needs work", gap: "Gap", unknown: "Unknown" },
    noFix: ["Keep the bar where it is", "No major gaps from your answers. The risk now is scope creep: ship one thing, measure it, then expand."],
  },
  areas: { usecase: "Use case", data: "Data", governance: "Governance", team: "Team", measurement: "Measurement", context: "Context" },
  verdicts: {
      build: ['Ready to build.', 'You have the basics most companies are missing. The work now is scoping one thing well and building it to last.'],
      pilot: ['Start with a pilot.', 'There is a real opportunity, but the gaps below would sink a big project. Run something small and measured while you close them.'],
      notyet: ['Not yet — and that is useful to know.', 'Building now would mostly produce a demo. Fix the basics below first; it is far cheaper than a stalled project.']
    },
  kinds: { docs: 'document set', workflow: 'workflow', product: 'product feature', unsure: 'use case' },
  steps: {
    notyet: ['An AI opportunity audit',
      'Before building anything: find the one job worth doing, what blocks it, and whether to skip AI for now. You get a ranked shortlist and an honest answer.'],
    pilot: ['A small, measured pilot',
      'One {kind}, one owner, an evaluation set from day one, and a clear number to move, while the gaps above get fixed in parallel.'],
    build: ['A production build',
      'You have the basics most companies lack. Scope one {kind}, build it to run in your stack with evals and monitoring from the start, and hand it over to your team.']
  },
  fixes: {
    pick: [9, 'Pick one job', 'Write down one task, who does it today and how often. A narrow first project beats a broad AI strategy.'],
    metric: [8, 'Name the number it should move', 'Time per case, response time, error rate, volume handled. Measure it now, before anything is built, so you have a baseline.'],
    volume: [5, 'Check the job is worth automating', 'If it happens rarely, look for a more frequent job nearby, or keep it manual.'],
    where: [8, 'Map where the content lives', 'List the systems, who owns each, and how to get at them. This is usually the longest part of the project.'],
    quality: [7, 'Clean up the source content', 'Pick the documents the assistant may use, retire stale ones and name an owner for each. The answers will only be as good as these.'],
    access: [9, 'Settle who can see what', 'Agree the permission rules and enforce them at retrieval, before anything reaches a model.'],
    policy: [7, 'Bring security in now', 'Share the use case with InfoSec early, so the design fits your policy instead of being re-approved later.'],
    provider: [8, 'Decide where your data may go', 'Outside provider under an enterprise agreement, or models inside your own cloud. Both work; not deciding stalls everything.'],
    risk: [10, 'Put a person in the loop', 'Where a wrong answer is costly, have someone review the output before it is used, at least until the evaluation results justify less.'],
    owner: [8, 'Name an owner with real time', 'One person who decides, unblocks and answers for the result.'],
    run: [6, 'Decide who runs it after launch', 'Plan for monitoring, content updates and model changes from day one, or plan a proper handover.'],
    sponsor: [6, 'Get a sponsor and a budget', 'A small pilot needs little money but someone senior who will act on the result.'],
    eval: [7, 'Build a small evaluation set', 'Collect real cases with known right answers. It is how every later change gets judged.'],
    regulated: [9, 'Raise the governance bar for your sector', 'In a regulated industry, settle data residency, audit logging and review before the pilot, not after.']
  },
  questions: [
    { id: 'sector', area: 'context', context: true,
      text: 'What kind of organization are you?',
      why: 'Regulated industries can absolutely ship AI, but the governance bar is higher. It changes what “ready” means.',
      options: [['Financial services or insurance', 'regulated'], ['Health or life sciences', 'regulated'], ['Government or public sector', 'regulated'], ['Something else', 'other']] },
    { id: 'kind', area: 'context', context: true,
      text: 'What kind of AI work are you thinking about?',
      why: 'Answering from documents, automating a workflow and building AI into a product fail in different ways.',
      options: [['Answering questions from our documents', 'docs'], ['Automating a workflow: email, forms, documents', 'workflow'], ['An AI feature inside our product', 'product'], ['Not sure yet', 'unsure']] },

    { id: 'job', area: 'usecase', text: 'What should AI do first?',
      why: 'Projects with one named job ship. Projects that start as an “AI strategy” usually stall after the demo.',
      options: [['One specific job, written down', 2], ['A shortlist, nothing picked yet', 1, 'pick'], ['We just know we should be using AI', 0, 'pick']] },
    { id: 'metric', area: 'usecase', text: 'How will you know it worked?',
      why: 'If no number moves, nobody can defend the budget next year, however good the demo looked.',
      options: [['A number we already track would move', 2], ['We have a rough idea', 1, 'metric'], ['We would know it when we see it', 0, 'metric']] },
    { id: 'volume', area: 'usecase', text: 'How often does that job happen today?',
      why: 'AI pays off on work that repeats. A job done twice a month rarely justifies a build.',
      options: [['Many times a day, across a team', 2], ['Weekly, or by a few people', 1], ['Rarely', 0, 'volume']] },

    { id: 'where', area: 'data', text: 'Where does the content it needs live?',
      why: 'Most of an AI project’s time goes into getting at the content, not the model.',
      options: [['In a few systems we know', 2], ['Spread across drives, wikis and inboxes', 1, 'where'], ['Mostly in people’s heads', 0, 'where']] },
    { id: 'quality', area: 'data', text: 'How current and trustworthy is that content?',
      why: 'An assistant repeats whatever it reads. Stale or contradictory documents become confident wrong answers.',
      options: [['Maintained, and someone owns it', 2], ['Mostly fine, some of it is stale', 1, 'quality'], ['Outdated or contradictory', 0, 'quality']] },
    { id: 'access', area: 'data', text: 'Who is allowed to see what?',
      why: 'Permissions have to be enforced before anything reaches a model, or the assistant becomes a way around them.',
      options: [['Permissions are defined and enforced', 2], ['Defined, but loosely enforced', 1, 'access'], ['Nobody is quite sure', 0, 'access']] },

    { id: 'policy', area: 'governance', text: 'Has security looked at AI tools yet?',
      why: 'Security found at the end means rework and re-approval. Found at the start, it shapes the design.',
      options: [['Yes, there is a policy', 2], ['The conversation has started', 1, 'policy'], ['Not yet', 0, 'policy']] },
    { id: 'provider', area: 'governance', text: 'Can your data go to an outside model provider?',
      why: 'This decides which models and which cloud you can use. “Only inside our own cloud” is a fine answer; not knowing isn’t.',
      options: [['We know: yes, or only inside our own cloud', 2], ['We would need to check', 1, 'provider'], ['No one has asked', 0, 'provider']] },
    { id: 'risk', area: 'governance', text: 'If it gives a wrong answer, what happens?',
      why: 'Every AI system is wrong sometimes. What matters is whether the mistake is cheap, caught, or neither.',
      options: [['Annoying, and easy to spot', 2], ['Costly, but a person reviews it first', 2], ['Costly, and nobody would check', 0, 'risk']] },

    { id: 'owner', area: 'team', text: 'Who owns this internally?',
      why: 'Projects without an owner with real time for it stall the week after the demo.',
      options: [['A named person with time for it', 2], ['Someone, on the side of their job', 1, 'owner'], ['No one yet', 0, 'owner']] },
    { id: 'run', area: 'team', text: 'Who runs it after launch?',
      why: 'AI systems need care after launch: content changes, models change, people find new ways to use them.',
      options: [['Our engineering team', 2], ['IT, with some help', 1, 'run'], ['We have not thought about it', 0, 'run']] },
    { id: 'sponsor', area: 'team', text: 'Is there a sponsor and a budget?',
      why: 'A sponsor gets decisions made. Without one, a good pilot waits months for the next step.',
      options: [['An executive sponsor and an approved budget', 2], ['A sponsor, but no budget yet', 1, 'sponsor'], ['Neither yet', 0, 'sponsor']] },

    { id: 'eval', area: 'measurement', text: 'Could you collect 50 real cases with the right answers?',
      why: 'That set is how you tell a better release from a worse one. Without it, “it feels better” decides.',
      options: [['Yes, within a week', 2], ['With some effort', 1, 'eval'], ['No idea where to start', 0, 'eval']] }
  ],
};

export type ReadinessCopy = typeof en;
