---
layout: ../../layouts/WritingLayout.astro
title: "AI didn't make code hard to understand. Code was already hard."
description: "Developers say code written by AI is hard to follow. They're right. But the AI learned from our code, and code has always been hard. What changed is how fast it arrives."
date: 2026-12-13
dateLabel: "2026 · 12"
---

Almost every engineering team I work with has the same complaint: the code the AI writes is hard to understand. It runs, the tests pass, and three weeks later someone needs to change it and spends an afternoon working out what it does and why.

The complaint is real. I've had those afternoons too. But I think it blames the wrong thing, and blaming the wrong thing leads teams to the wrong fix.

## The AI learned from us

Coding assistants learned to write code by reading huge amounts of code written by people: public projects, open-source libraries, tutorials, forum answers, and the side project someone abandoned years ago.

Think about the code you've inherited in your career. How much of it was easy to understand? I've worked in banks, telecoms and media for close to twenty years, and my honest answer is: not much. Most code is written under deadline, by someone who understood the problem that week, for a reader they assumed would understand it too. The comments describe what the code did two rewrites ago. The clever part has no explanation, because it seemed obvious at the time.

That's what the AI learned from. When it writes a function that works but is hard to follow, it isn't inventing a new kind of bad code. It's repeating the kind we've always written, only faster and in larger amounts. And if it surprises you, it may be because you mostly read your own code, which always looks clearer to the person who wrote it.

## Code is hard because the problem is hard

The second point matters more. Code has always been hard to understand, and not mainly because programmers are careless.

Decades ago, the computer scientist Fred Brooks split complexity into two kinds. Some of it is self-inflicted: clumsy tools, bad names, layers nobody needed. He called that accidental. The rest comes from the problem itself, and he called that essential. A payment system is hard to read because payments are hard: currencies, retries, partial refunds, fraud rules, and what the regulator thinks about all of it. A permissions system is hard to read because "who may see what" is genuinely complicated in any real company.

Having an AI write the code doesn't change the essential part. The business rules are just as tangled whoever types them. If anything, AI is good at removing the self-inflicted part: it writes the repetitive setup code, the wiring and the tests you might have skipped. What's left is the part you actually have to think about, which is the hard part, and it was always going to be hard to read.

So when someone says "AI code is hard to understand," part of what they mean is "this problem is hard to understand." No code generator will fix that.

## What actually changed

That doesn't mean nothing changed. Three things did, and they're the real problem.

**Volume.** Developers used to write code at about the speed they could understand it. Not anymore. An AI agent can produce a day's worth of changes in minutes, but nobody reads faster than before. The gap between code written and code understood is new, and it grows every week.

**Nobody had to understand it to write it.** When a colleague wrote something confusing, you could ask them why. The reasoning existed somewhere, even if not in the code. With AI-written code, there may be no reasoning to recover. The person who accepted it may only know that the tests passed.

**Review became the bottleneck.** Reading code was always harder than writing it. Now most of the work is reading, and teams haven't changed how they review, how big each change is, or who is responsible for what gets accepted.

That's the real issue. I'd call it understanding debt, not a code quality problem. The code isn't unusually bad. It just arrives faster than anyone can take it in.

## What I tell teams to do

The answer isn't to stop using these tools, or to wait for an AI that writes beautiful code. It's to make understanding part of the work again.

- **Whoever accepts the code owns it.** If you can't explain it in a review, it isn't ready, exactly as if a colleague had written it.
- **Keep changes small.** An AI agent will happily produce a thousand-line change. Nobody reviews a thousand lines well. Ask for it in pieces you can actually read.
- **Write down what you want first.** A few lines on what the change should do, and why, give the AI a clearer target and give the next reader the explanation the code won't.
- **Use the AI to explain, not just to write.** Ask it to walk through the change, list what it assumed, and write tests for the tricky cases. Then check that its explanation matches the code.
- **Clean up the code it copies from.** AI agents imitate the code around them. A project with clear names, consistent habits and a few good examples gets better results than one full of exceptions. That was always good advice. Now it pays off twice.

None of this is new. It's what good teams always had to do, just with much more code coming in.

## The hard part stays

Software is hard because it turns messy real-world rules into exact instructions, and someone has to understand both. AI changes who types the instructions and how fast. It doesn't change the nature of the job. The teams I see doing well with these tools aren't waiting for cleaner code. They decided that understanding the code is still their job, and they organized their work around that.

If your team ships code faster than it can understand it, that's fixable. It's also a big part of what I train teams on. [Tell me where you're stuck.](/#contact)
