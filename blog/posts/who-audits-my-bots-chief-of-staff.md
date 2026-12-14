---
topic: bots
summary: "I talk to one bot. I checked its account against the record, and the checkers I used both work for it."
date: 2027-01-25
tags: [pipeline, agentic-engineering]
draft: false
image: /assets/og/blog/who-audits-my-bots-chief-of-staff.jpg
thumb: /assets/thumbs/who-audits-my-bots-chief-of-staff.jpg
---

# Who audits my bots' Chief of Staff?

_I talk to one bot. I checked its account against the record, and the checkers I used both work for it._

My timeline said a bot had asked me to confirm a new rule. The bot had never asked. It had never even received the rule. The story had started with my Chief of Staff, which said only that the bot "might ask". The write-up turned a maybe into a fact.

I went back through **three** places where the accounts disagreed. The two bots that checked the record both report to the one they were checking. I built it that way.

## TL;DR

- My Chief of Staff is the one bot I talk to. If its version is wrong, I hear the wrong version.
- In none of those places was the Chief of Staff shown to be wrong in its final word: one was a correct maybe recorded badly, one matched what I had said, one was split by step.
- The recording error was caught by two bots reading chat histories against the boards, not by the chart.
- Both of those bots report to the Chief of Staff.

## One window

My Chief of Staff delegated and never did the work itself. It was the only bot that changed the status of a row on my events board, and only after I approved. So I went back through day one and asked a simple question: when my Chief of Staff told me something, who checked it?

## Three disagreements

**A prediction recorded as an event.** My Chief of Staff told me some bots were asking me to confirm the rule, and that another "might ask too". By the time it reached my timeline, which my Researcher wrote, that bot was listed as having asked. Its chat history shows it never did. The prediction was labelled correctly. The record of it was wrong.

**One row or many.** My Code Auditor had written a string of separate rows to the handoffs board. The two bots' versions of what my Chief of Staff said about it differ. My own words were: one row, then keep adding to it. The Chief of Staff's final version matched that. It was right.

**When deploy monitoring moved.** My Chief of Staff and my Bot Designer gave different minutes. The chat histories show a handover in steps: I asked, the Release Manager dropped deploys from its watch, then I made the checkers pull-request-only. Both were right about their own step.

## What made it checkable

For the third one, my Chief of Staff had written timed notes as it acted: who now monitors deploys, and what the checkers now do. Those notes made the timeline easy to settle. The one that went wrong was a remark about what another bot might do, which hardened on the way into what it did.

## Who did the checking

My Bot Designer and my Researcher, reading chat histories. Both sat directly under the Chief of Staff.

That was the gap in my chart: the auditors worked for the thing they audited. The Chief of Staff wrote their instructions and judged their work. On day one it didn't matter, because I asked them directly during a post-mortem. If I hadn't stepped outside the chain to ask, nothing in the chart would have raised it.

## What I would do differently

1. **Every decision gets a dated note.** What was decided, at what minute, from which event.
2. **No circular audit lines.** A bot should not be the only audit of its own boss. The check sits outside that line, or I run it.
3. **Keep predictions apart from events.** A claim about another bot points at that bot's own record.
4. **Score the Chief of Staff**, the same way I score the code checkers: confirmed, disputed or overturned.

## Try it yourself

```txt
If one bot is your single point of contact:
- It writes a dated note every time it decides, delegates or changes a rule.
- Any claim about another bot cites that bot's own record.
- One check sits outside its reporting line and re-reads its notes against the log.
- Predictions are labelled as predictions.
- Keep a tally of where its account, or the record of it, was wrong.
```

The bot I hear everything from was the one with the least checking on it. Fix that before you need to.
