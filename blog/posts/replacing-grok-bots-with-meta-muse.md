---
topic: models
summary: "Ten background checks used 10.3 million tokens in 45 minutes. The model didn't fail. I had put it on a five-minute timer."
date: 2026-12-11
thumb: /assets/thumbs/replacing-grok-bots-with-meta-muse.jpg
image: /assets/og/blog/replacing-grok-bots-with-meta-muse.jpg
tags: [pipeline, agentic-engineering]
draft: false
---

# I replaced my Grok bots with Meta Muse. Then I ran out of tokens.

_Ten background checks used 10.3 million tokens in 45 minutes. The model didn't fail. I had put it on a five-minute timer._

When I retired my eighteen Grok bots in November, I missed one thing: a quiet briefing waiting by my coffee. I wanted Meta Muse to give it back. One digest at 6 am, one clean dashboard, done.

On 3 December there was no digest by my coffee. The 6 am run had been skipped because I was out of tokens. It was the second time in eight days.

## What I thought was expensive

I was on the free plan, which has a weekly limit and no token number on the label. The obvious suspect was the digest. It was the big job with the research in it, and it didn't have much to show for itself.

The digest was heavy. It was not the interesting part.

## What was actually running

I also had my dashboard check for clicks every five minutes. That is 288 runs a day, about three-quarters of everything on the schedule.

It felt like a free thing. In a script it would be: look for a click, find none, go back to sleep. In an agent runtime, the looking is done by a model.

The weekly limit reset just after 7 am on 3 December, and the sync started again. Ten runs went through in 45 minutes. Together they used **10,337,933 tokens**.

Every one of the ten called the model. After each one, my main chat agent read through its whole context again and replied with a tool called `nothing_to_do`.

I had built a machine for paying, in tokens, to be told there was nothing to do.

## Then I tried to fix the digest

I cut the digest to tech news only. Before running it, Muse estimated 30,000 to 60,000 tokens. It used 856,348, about fourteen times the top of its own guess.

Then I stripped it to the studs: three searches, no opening pages, four bullets at most, one agent only, and a written instruction to stay under 50,000 tokens.

It used 265,820. A second delivery agent turned up anyway, despite the line telling it not to. The first report I got said 39,005 and under budget. That was only the delivery agent. The research agent underneath it had used the rest.

## What I got wrong

I treated "scheduled" as if it meant "cheap". A timer doesn't care whether there is work. It just asks, and every ask spends tokens.

I also trusted the summaries. The cron history showed runs and durations. The numbers that mattered were in the per-message token table, and I only found them by asking for the rows.

There was ordinary mess too. The digest kept trying to read a calendar on a Mac that had been offline for all nine days I have logs for. Nobody told it to stop, because nobody was reading that far down.

I switched off every one of my own scheduled jobs, the digest included. No version has yet earned its share of a weekly limit, so this one ends with the jobs off, not with a perfect tune.

## What I would do now

Before putting an agent on a timer, I would answer three questions:

1. Can a script tell whether there is any work? If it can, the script runs on the timer and the model only wakes when the answer is yes.
2. What did one run cost, counted from the message rows rather than the summary?
3. What is that number multiplied by the runs per day?

You can paste this into your agent runtime:

```text
For every scheduled job, show me:
1. Runs per day.
2. Tokens for the last run, summed from the per-message usage rows,
   including every sub-agent and the reply in the main chat.
3. Runs multiplied by tokens.
Do not estimate. Where there are no rows, say "not measured".
Then list the jobs that a plain script could gate.
```

Put the check in a script. Keep the model for the days when something actually happened.
