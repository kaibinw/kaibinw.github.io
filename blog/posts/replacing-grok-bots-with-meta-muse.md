---
date: 2026-12-11
tags: [pipeline, agentic-engineering]
draft: false
---

# I tried replacing my Grok bots with Meta Muse

_Within two weeks, I burned through my token allowance twice. Not because the model failed—because it obeyed my verification rules too well, and the runtime has a 266k-token floor._

Nov 2026 I said goodbye to my Grok Bots. I wanted Meta Muse to take over their separate jobs, the tech digest, the OzBargain scavenger hunt, the news, as one morning brief. I thought a dashboard would tie it together.

Two weeks later I had hit zero tokens twice, exhausting the 1M-token head both times, and my cron logs couldn't tell me which job did it. Four morning digests in a row were skipped, 30 November to 3 December. $0 spent, because there was nothing to spend.

The cron history records run duration and tool calls, not tokens. The real numbers were one layer down, in a database table called `agent_message_token_usage`.

## The two leaks

**The obvious one: frequency.** A dashboard click-sync ran every five minutes, 288 times a day, about 75% of my scheduled user runs. Every check called the model, whether I had clicked or not.

**The silent one: depth.** One digest at 6:00 AM, carrying four buckets.

| Full digest | Input tokens | Time | Bullets |
| --- | --- | --- | --- |
| 27 November | 1,590,957 | 6m 20s | 1 |
| 28 November | 1,256,641 | 4m 27s | 2 |
| 29 November | 2,236,190 | 9m 17s | 4 |

The 29 November run made 30 or so checks and returned four bullets: 0 OzBargain, 0 Tech, 4 Global News, 0 Perth.

## Why good rules backfire on agents

In a scripted pipeline, filtering is free. A regex, an RSS check or an empty array costs milliseconds. In an agent runtime, the model is the filter, and verifying costs what writing costs. Well over 90% of the work, by my reading of the run, went into things that never reached the page.

1. **A broken source.** The OzBargain RSS feed returned 404, which set off full node crawls and 10 to 11 rejected deals per run.
2. **Offline dependencies.** The iPhone and Mac mini calendar checks failed three times a day before falling back to an 8-day-stale cache.
3. **Proving nothing happened.** Perth Radar searched every morning just to establish that events weren't new.
4. **No ceiling.** Tech and AI had no bullet cap and required multi-source cross-checks.

Then the multiplier. Every search turn re-bills the conversation so far, so each result is paid for again on every turn after it. The cost grows roughly with the square of the number of turns. It shows in the ratio: about 80 input tokens for every output token.

## Hitting the architectural floor

I measured three runs.

| Run | Setup | Input | Output | Time | Bullets |
| --- | --- | --- | --- | --- | --- |
| 29 November | Full four-bucket digest | 2,236,190 | not quoted | 9m 17s | 4 |
| 3 December, `59775341` | Tech and AI only, uncapped | 845,724 | 10,624 | 2m 04s | 11 |
| 3 December, `deebf3d1` | 3 snippet-only searches, no page opens, max 4 bullets | 263,425 | 2,395 | 34s | 4 |

Before run `59775341`, the agent estimated 30k to 60k tokens. It used 856,348, roughly 15 times the guess. Of the input, 775,663 was the research agent and 70,061 the delivery agent; output split 9,540 and 1,084.

So I capped it hard. Run `deebf3d1` used 265,820 tokens in total. Input fell 88% from the 29 November run. My target was 50k.

| `deebf3d1` | Research agent | Delivery agent |
| --- | --- | --- |
| Input | 224,793 | 38,632 |
| Output | 2,022 | 373 |

With three snippet searches and no page opens, the research agent still used about 225k. I read that as base system and memory context that arrives before my work does. On top sits a separate delivery agent, about 39k, which the runtime always runs and which ignores single-agent instructions in my prompt.

One more catch. A background note first logged only the delivery agent's 39,005 tokens and flagged the run as under cap. The full database query showed the 224,793-token research pass underneath it.

## The lesson

I deleted the 288-a-day sync, paused the other four scheduled jobs, and in the end paused the daily digest too. Scheduled runs went from about 292 a day to zero.

Do not use a heavy cloud agent runtime, with a floor like this one, for deterministic daily polling. Keep cron scripts local and dumb. Use cloud agents only where persistent browser state actually pays for itself.
