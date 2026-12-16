---
topic: gates
summary: "A coding assistant wrote my first post from the logs and my research bot checked it. Both made mistakes, and so did I."
date: 2026-12-21
tags: [pipeline, agentic-engineering]
draft: false
image: /assets/og/blog/first-draft-numbers-wrong-six-places.jpg
thumb: /assets/thumbs/first-draft-numbers-wrong-six-places.jpg
---

# My first draft got the numbers wrong in six places

_A coding assistant wrote my first post from the logs and my research bot checked it. Both made mistakes, and so did I._

My first post about running a bot team was written from real logs. That was the point: receipts, not vibes. Then I had it fact-checked against the same logs, and **six** of the numbers were wrong.

## TL;DR

- The first draft came from my Builder, reading the boards. Its numbers did not all match the record.
- A second AI reviewer added a cause, "state isolation", that no evidence supported.
- My research bot, the one doing the checking, carried its own wrong count into the brief and timeline.
- The rule now: every number carries its source at the moment it is written.

## What was wrong

Here is where the first draft and the record parted, going by the boards and the code history.

- It undercounted the app pull requests my Compliance Gate halted.
- It undercounted the site pull requests that merged before the final checks.
- It undercounted the rows on the events board in the busiest hour.
- It gave a time for pausing pull request watching that no source shows.
- It said the production build was broken for much less time than it was.
- It said the Release Manager started watching pull requests at the moment it actually stopped watching deploys.

None of this was caught by reading the draft. It reads fine. It was caught by going back to the record, line by line. The fix is the same however each number got in: check every figure against its row before publishing.

## The cause nobody could show

A second AI reviewer read the draft and offered a neat explanation for the chaos: broken "state isolation" between agents. It sounded right. The fact-check found nothing to support it. The record shows other causes: questions nobody owned, bots with overlapping jobs, merges that ran ahead of the checks, and halts that didn't block anything. Nothing in it shows state leaking from one agent to another.

A plausible cause with no evidence is worse than no cause, because it points the fix at the wrong thing. It came out.

## My research bot's mistakes

The bot doing the checking made mistakes too.

- Its timeline and its brief had the Code Auditor writing one handoff row fewer than the board shows. The wrong number had already gone into the brief, the timeline and the corrected posts before it was fixed.
- Its first timeline repeated a version of events from my Chief of Staff that turned out to be a prediction, not an event: that a particular bot had asked me to confirm a rule. It hadn't.
- Earlier in the day, its research pages had come out empty and had to be backfilled. "Backfill it" became a standing rule.

On my org chart, the research bot reports straight to my Chief of Staff. Nobody sits between them whose job is to re-count. The checkers on the code side have a scorekeeper. The checker of my posts had no one.

## My mistake

I let the draft get written before anyone had agreed on the numbers. I had a gated setup with a scorekeeper for code changes, and nothing like it for the words I was about to publish about them. The research was one bot, unchecked. Checkers need checkers.

## What I would do differently

1. **Every number carries a time and a source.** An "as of" time, plus the log row it came from. No source, no number.
2. **Agree the numbers before the draft is written**, not after.
3. **Give the research the same second look as the code.**
4. **Make a theory cite its evidence.** If a reviewer names a cause, it is a guess until it points at the line in the log.

## Try it yourself

```txt
Before using an AI to write a post-mortem or report from logs:
1. Every number carries an "as of" time and a source (table row, PR ID, commit).
2. If you suggest a root cause, cite the log entry where it happened. No citation = label it a guess.
3. List every number for a second, separate pass to re-count before the text is written.
```

The logs were right all along. The mistakes were in reading them, and in trusting the first reading.
