---
date: 2026-12-11
tags: [pipeline, agentic-engineering]
draft: false
---

# I tried replacing my Grok bots with Meta Muse

_Within two weeks, I burned through my token allowance twice. Not because the model failed—because it obeyed my verification rules too well, and the runtime has a 266k-token floor._

In November 2026, I said goodbye to my Grok bots. I wanted Meta Muse to take over their separate jobs—the tech digest, the OzBargain scavenger hunt, the news—as one morning brief. I thought a dashboard would tie it together.

Two weeks later I had hit zero tokens twice, exhausting my 1M-token allowance both times, and my cron logs couldn't tell me which job did it. Four morning digests in a row were skipped, 30 November to 3 December. $0 spent, because there was nothing left to spend.

The cron history records run duration and tool calls, not tokens. The real numbers were one layer down, in a database table called `agent_message_token_usage`.

## The two leaks

**The obvious one: frequency.** A dashboard click-sync ran every five minutes, 288 times a day, making up about 75% of my scheduled runs. Every check called the model, whether I had clicked or not.

**The silent one: depth.** One digest at 6:00 AM, carrying four buckets.

| Full digest | Input tokens | Time | Bullets |
| --- | --- | --- | --- |
| 27 November | 1,590,957 | 6m 20s | 1 |
| 28 November | 1,256,641 | 4m 27s | 2 |
| 29 November | 2,236,190 | 9m 17s | 4 |

The 29 November run made 30 or so checks and returned four bullets: 0 OzBargain, 0 Tech, 4 Global News, 0 Perth.

## Why good rules backfire on agents

In a scripted pipeline, filtering is free. A regex, an RSS check, or an empty array costs milliseconds. In an agent runtime, the model is the filter, and verifying costs as much as writing. Well over 90% of the work, by my reading of the run, went into things that never reached the page.

1. **A broken source.** The OzBargain RSS feed returned 404, which set off full page crawls and 10 to 11 rejected deals per run.
2. **Offline dependencies.** The iPhone and Mac mini calendar checks failed three times a day before falling back to an 8-day-stale cache.
3. **Proving nothing happened.** Perth Radar (a local event feed) searched every morning just to establish that nothing was new.
4. **No ceiling.** Tech and AI had no bullet cap and required multi-source cross-checks.

Then came the multiplier. Every search turn re-ingests the conversation so far, so each result is paid for again on every turn after it. The cost grows roughly with the square of the number of turns. In my uncapped run, that worked out to roughly 80 input tokens for every output token.

## Hitting the architectural floor

I measured three runs.

| Run | Setup | Input | Output | Time | Bullets |
| --- | --- | --- | --- | --- | --- |
| 29 November | Full four-bucket digest | 2,236,190 | not logged | 9m 17s | 4 |
| 3 December, `59775341` | Tech and AI only, uncapped | 845,724 | 10,624 | 2m 04s | 11 |
| 3 December, `deebf3d1` | 3 snippet-only searches, no page opens, max 4 bullets | 263,425 | 2,395 | 34s | 4 |

Before run `59775341`, the agent estimated 30k to 60k tokens. It used 856,348—roughly 15 times the guess. Of the input, 775,663 went to the research agent and 70,061 to the delivery agent; output split 9,540 and 1,084.

So I capped it hard. Run `deebf3d1` dropped input tokens by 88% from the 29 November run, down to 263,425 (265,820 total). My target was 50k.

| `deebf3d1` | Research agent | Delivery agent |
| --- | --- | --- |
| Input | 224,793 | 38,632 |
| Output | 2,022 | 373 |

With three snippet searches and no page opens, the research agent still used about 225k input tokens. I read that as base system and memory context that loads before my work starts. On top sits a separate delivery agent—about 39k tokens—which the runtime always invokes and which ignores single-agent instructions in my prompt.

One more catch: a background note first logged only the delivery agent's 39,005 total tokens and flagged the run as under cap. The full database query revealed the 224,793-token research pass underneath it.

## The lesson

I deleted the 288-a-day sync, paused the other four scheduled jobs, and eventually paused the daily digest too. Scheduled runs went from about 292 a day to zero.

Do not use a heavy cloud agent runtime with a 266k-token floor for deterministic daily polling. Keep cron scripts local and dumb, and save cloud agents for tasks that genuinely require open-ended reasoning or persistent browser state.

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
