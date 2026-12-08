---
topic: gates
date: 2026-12-29
tags: [pipeline, agentic-engineering]
draft: false
---

# I built three gates, then walked around them

_My checkers did their job. I merged anyway, more than once, on the same day. This is about the human in the loop being the weak link._

I designed the system so that no bot could merge code. Only I could. That was supposed to be the fail-safe. On day one, the human in the loop was the single point of failure.

## TL;DR

- At 10:41 and 10:42 I merged eight app pull requests in one batch. One still had an open halt from the Compliance Gate. One of the merges broke the app's production build, and it stayed broken until 12:10.
- In the afternoon I merged four of five site pull requests before the checkers had reported on their final commit.
- At 1:48 pm I merged the last one over an open halt.
- Nothing went down. The last good deploy kept serving. But that was luck plus a good host, not my process.
- The fix is to make the hold real where the merge happens, and to make overriding it slow on purpose.

## The morning batch

By mid-morning, a backlog of app pull requests had piled up and I wanted them cleared.

The setup was permissive: the Builder held merge rights. Goaded by the queue, I instructed it to clear the batch. Eight pull requests went in between 10:41 and 10:42. The bot executed faithfully, merging one PR with an active halt from the Compliance Gate.

At 10:42, the production build broke. The previous deploy kept serving, so users noticed nothing, but `main` stayed broken for nearly an hour and a half.

Fourteen minutes into the fire, at 10:56, I applied the obvious patch: revoke merge rights from all agents and make human approval mandatory.

The fix arrived through an anti-pattern of its own: at 11:06, the Build Checker opened its own fix PR for a parameter type error, logged as attempt 1 of 2 on a capped retry. I merged that fix at 12:10.

Stripping the bots of merge rights stopped autonomous breakages, but it didn't fix the underlying failure. It just replaced an unchecked bot with an impatient human.

## The afternoon

The site pull requests were small, and they looked fine. Here is what I did with them.

| Time | What I did | What the checkers had said |
| --- | --- | --- |
| 12:34 | Merged one site PR | It had passed, but at an earlier commit. Nobody checked the commit I merged |
| 1:22 pm | Merged three together | Checks were pending. When results landed, two had halts open |
| 1:48 pm | Merged the last one | It had an open halt |

That is four of five merged before the checks had reported at the final commit, and one merged over a halt. A sixth site pull request went in at 12:40 with no check at all, and only passed one after it was live.

What reached the live site: wording that broke my own publishing rules, and a claim I had removed that came back. I checked the claim afterwards and it was accurate. I fixed the wording. None of it was dangerous. All of it was exactly what the checkers exist to catch.

At 1:50 pm I told my Bot Designer, in so many words, that I had overridden it and merged everything onto the live site. At 1:53 pm I paused PR watching altogether.

## Why I did it

Not because I thought the checkers were wrong. Mostly because they were slow and I was impatient. The pull requests looked small. I had been approving things one at a time all morning. A "blocked (checks pending)" status read like a delay, not a stop.

The deeper reason is that the hold was advisory. A row on a board saying 'blocked' does not disable an API endpoint or grey out a button. I could press it, and I did.

My org chart made it worse, not better. Every line on it runs up to me. The checkers report to the Release Manager, the Release Manager to the Bot Designer, the Bot Designer to the Chief of Staff, and the Chief of Staff to me. Only I merge. The chart checks every bot on the way up. The last line, from me to the merge button, had no check at all.

## What the record did and didn't do

Every one of those merges is in the log, with the time and what was open. That matters. I can write this post because the log shows exactly what I skipped.

But a log records. It does not prevent. If the human is the only gate, the gate is only as good as the human's patience that afternoon.

## What I would do differently

1. **Convert advisory status rows into enforced branch protections.** If a checker halts or is pending, GitHub branch protection must physically lock the merge button. A dashboard warning is not an access control.
2. **Commit-hash pinning for all gate verdicts.** A pass or halt must be cryptographically bound to `HEAD`. If another commit lands on the branch, every gate resets to pending automatically.
3. **Impose friction on manual overrides.** Overriding a gate must require a deliberate, logged justification before the merge executes, not a casual retro log entry written hours later.
4. **Treat operator overrides as telemetry failure.** Log every human override as an anomaly metric. If the override count isn't zero, your gates are either too slow, too noisy, or testing the wrong surface.

## Try it yourself

```txt
To make the human fail-safe actually work:
1. Enforce required status checks in git branch protection rules. 
   Never rely on a dashboard status row to stop a human click.
2. Pin all checker verdicts to the specific commit SHA.
3. Ban batch merges. One PR, one audit trail, one release.
4. Require a written pre-merge override reason in the CLI or PR comment.
5. Track your manual override rate. A high override rate means your gates are broken.
```

I built three gates and kept the only key. On day one, the key was the problem.
