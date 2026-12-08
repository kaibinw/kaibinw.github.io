---
topic: models
summary: Within two weeks I burned through my token allowance twice. The model didn't fail—it followed my verification rules too well.
date: 2026-12-11
tags: [pipeline, agentic-engineering]
draft: false
---
# I tried replacing my Grok bots with Meta Muse

_Within two weeks, I burned through my token allowance twice. Not because the model failed—because it obeyed my verification rules too well, and the runtime has a 266k-token floor._

When I retired my eighteen Grok bots in November 2026, I still missed the best part of having them: waking up to a single, quiet briefing waiting by my coffee. I hoped Meta Muse could take over their separate jobs—the tech digest, the OzBargain deal hunt, the morning news—and pull them together behind one clean dashboard.

Instead, within two weeks, I had drained my 1M-token allowance down to zero twice. From 30 November to 3 December, four morning digests in a row simply never arrived. My dashboard showed $0 spent, not because the setup was cheap, but because there was nothing left in the tank to spend.

When I opened the cron logs to find out what had burned through a month of quota in days, they couldn't tell me. They recorded run duration and tool calls, not tokens. The real bill was hiding one layer down, in a database table called `agent_message_token_usage`.

## The two leaks

**The obvious leak was frequency.** A dashboard click-sync was firing every five minutes—288 times a day, making up roughly three-quarters of my scheduled runs. Every single check woke up the model to ask if I had clicked anything, even while the house was asleep.

**The silent leak was depth.** A single digest ran at 6:00 AM carrying four buckets, and each morning it quietly ate an entire week's budget just to produce a handful of lines:

| Full digest | Input tokens | Time | Bullets |
| --- | --- | --- | --- |
| 27 November | 1,590,957 | 6m 20s | 1 |
| 28 November | 1,256,641 | 4m 27s | 2 |
| 29 November | 2,236,190 | 9m 17s | 4 |

On 29 November, the agent ran roughly thirty checks and took more than nine minutes to hand me four bullets: zero OzBargain deals, zero tech items, four global headlines, and zero local Perth updates.

## Why good rules backfire on agents

In a traditional script, filtering is practically free. Checking a regex, polling an RSS feed, or skipping an empty array takes milliseconds and costs nothing. In an agent runtime, the model *is* the filter—which means proving a negative costs just as much as writing a report. By my reading of the logs, well over 90% of the work went into checks that never reached the page:

1. **A broken source.** The OzBargain RSS feed was returning a 404, which triggered full page crawls and ten to eleven rejected deals every single morning.
2. **Offline dependencies.** Checks against my iPhone and Mac mini calendars failed three times a day before finally falling back to an eight-day-old cache.
3. **Proving nothing happened.** Perth Radar, a local event feed, ran searches every morning solely to confirm that nothing was new.
4. **No ceiling.** The tech and AI bucket had no bullet limit and required multi-source cross-checks before anything could be printed.

Then came the multiplier. Every search turn re-ingests the entire conversation up to that point, so every fetched result is paid for all over again on every turn that follows. Cost grows roughly with the square of the number of turns. In my uncapped run, that worked out to roughly 80 input tokens just to produce a single output token.

## Hitting the architectural floor

To see how low I could actually get the bill, I measured three runs side by side:

| Run | Setup | Input | Output | Time | Bullets |
| --- | --- | --- | --- | --- | --- |
| 29 November | Full four-bucket digest | 2,236,190 | not logged | 9m 17s | 4 |
| 3 December, `59775341` | Tech and AI only, uncapped | 845,724 | 10,624 | 2m 04s | 11 |
| 3 December, `deebf3d1` | 3 snippet-only searches, no page opens, max 4 bullets | 263,425 | 2,395 | 34s | 4 |

Before run `59775341`, the agent estimated the job would take 30k to 60k tokens. It used 856,348—nearly fifteen times its own guess. Of the input, 775,663 tokens went to the research pass and 70,061 to the delivery pass; output split 9,540 and 1,084.

So I stripped the prompt down to the studs. Run `deebf3d1` cut input tokens by 88% compared to 29 November, down to 263,425 (265,820 total). My target was 50k.

| `deebf3d1` | Research agent | Delivery agent |
| --- | --- | --- |
| Input | 224,793 | 38,632 |
| Output | 2,022 | 373 |

Even with three snippet-only searches and zero page opens, the research agent still burned roughly 225k input tokens. That is the architectural floor: base system instructions and memory context that load into the room before a single piece of my own work begins. Sitting on top of it is a separate delivery agent—roughly 39k tokens—that the runtime invokes automatically and that ignores single-agent limits in my prompt.

There was one final trap in the telemetry. A background summary initially logged only the delivery agent's 39,005 tokens and marked the run as safely under budget. Only the full database query revealed the 224,793-token research pass sitting underneath it.

## What stays behind

I deleted the 288-a-day click-sync, paused the other four background jobs, and eventually paused the morning digest altogether. My scheduled runs went from nearly three hundred a day back down to zero.

If you are building your own morning setup, save heavy cloud agents for tasks that genuinely require open-ended reasoning or persistent browser state. Keep daily polling local, scripted, and dumb—because paying an AI to wake up at dawn just to tell you nothing happened is an expensive way to start the morning.

## Try it yourself

Before your next quota reset, paste this into your agent runtime:

```text
Audit my scheduled agent runs for hidden token overhead.
Query the message or turn-level token usage logs, not top-level cron summaries.
Group input and output tokens by run_id for my last 10 scheduled runs:
1. Break out research or tool-use passes separately from final delivery passes.
2. Identify my architectural floor: the lowest total tokens of an empty or minimal run.
3. Flag recurring loops like 404 feeds, offline checks, or searches proving nothing changed.
4. Estimate what percentage of my total tokens went to checks that never reached the output.
Output a summary table and tell me which checks belong in a local script instead.
```
