---
topic: gates
summary: "My checkers did their job. I merged anyway, more than once, on the same day. The weak link was me."
date: 2027-01-04
tags: [pipeline, agentic-engineering]
draft: false
image: /assets/og/blog/built-three-gates-then-walked-around-them.jpg
thumb: /assets/thumbs/built-three-gates-then-walked-around-them.jpg
---

# My bots flagged the code. I merged it anyway.

_My checkers did their job. I merged anyway, more than once, on the same day. The weak link was me._

I asked my Builder to merge all but a couple of the waiting pull requests on my app. One of those it merged still had an open halt. The production build broke and stayed broken for **88 minutes**.

I have checkers for this: a Build Checker, a Compliance Gate and a Code Auditor. On day one, the human in the loop was the single point of failure.

## TL;DR

- I had a batch of app pull requests merged at once, one of them over a halt, and the build broke.
- In the afternoon I merged site pull requests before the checkers had finished, and one over an open halt.
- Nothing went down. The last good deploy kept serving. That was luck plus a good host, not my process.
- The fix is to make the hold real where the merge happens, and to make overriding it slow on purpose.

## The morning batch

At that point the Builder held merge rights. It did what I asked, including the pull request with an active halt from the Compliance Gate. The previous deploy kept serving, so users noticed nothing, but `main` was broken.

Soon after, I took merging away from the bots: only I merge. The Build Checker opened a fix for a type error, and I merged it.

Stripping the bots of merge rights stopped them merging. It didn't fix the underlying failure. It replaced an unchecked bot with an impatient human.

## The afternoon

The site pull requests were small, and they looked fine. Most of the ones that went to the checkers I merged before they had reported on the final commit. One had passed only at an earlier commit, and others went in together while checks were pending. When those results landed, some had halts open. I merged another straight over an open halt. One more went in with no check at all, and only passed one after it was live.

What reached the live site: wording that broke my own publishing rules, and a claim I had removed that came back. I checked the claim afterwards and it was accurate. I fixed the wording. None of it was dangerous. All of it was exactly what the checkers exist to catch.

That afternoon I told my Bot Designer, in so many words, that I had overridden it and merged everything onto the live site. Then I paused pull request watching altogether.

## Why the hold didn't hold

The hold was advisory. A row on a board saying "blocked" does not disable anything or grey out a button. I could press it, and I did.

My org chart didn't help. The checkers report to the Release Manager, the Release Manager to the Bot Designer, the Bot Designer to the Chief of Staff, and the Chief of Staff to me. The chart checks every bot on the way up. The last line, from me to the merge button, had no check at all.

## What the record did and didn't do

Those merges are in the log, with the time and what was open. That matters. I can write this post because the log shows exactly what I skipped.

But a log records. It does not prevent. If the human is the only gate, the gate is only as good as the human's patience that afternoon.

## What I would do differently

1. **Turn status rows into branch protection.** If a checker halts or is pending, the merge button should be locked. A board warning is not access control.
2. **Pin every verdict to a commit.** If another commit lands, every check goes back to pending.
3. **Make overrides slow.** A written reason before the merge runs, not a note afterwards.
4. **Count the overrides.** If the number isn't zero, the checks are too slow, too noisy or looking at the wrong thing.

## Try it yourself

```txt
To make the human fail-safe actually work:
1. Require status checks in branch protection. Never rely on a status row to stop a human click.
2. Pin each checker verdict to the commit SHA.
3. No batch merges. One PR, one record.
4. Require a written override reason before the merge.
5. Count your overrides.
```

I built the gates and left myself able to walk past every one. On day one, that was the problem.
