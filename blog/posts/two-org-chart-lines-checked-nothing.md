---
topic: bots
summary: "Most agent org charts copy a company. Mine did too. Here is what each line checks, and the two that checked nothing."
date: 2027-01-18
tags: [pipeline, agentic-engineering]
draft: false
image: /assets/og/blog/two-org-chart-lines-checked-nothing.jpg
thumb: /assets/thumbs/two-org-chart-lines-checked-nothing.jpg
---

# Two lines on my org chart checked nothing. One couldn't stop a merge.

_Most agent org charts copy a company. Mine did too. Here is what each line checks, and the two that checked nothing._

**Two** of the lines on my bots' org chart did nothing. One was a "hold" that wrote a word on a board and had no way to stop code being merged. The other was an auditor with no power to halt, fail or hand off anything. It had an audit to run and nothing it could stop.

The chart looked like a company: a chief at the top, specialists underneath, arrows between them. That tells you very little about what happens when something goes wrong. I drew mine twice in one morning, and the second version is the one that stayed. When I went back through the log, the useful question was not "who reports to whom". It was "what does this line stop?"

## TL;DR

- A line on an agent org chart earns its place only by what it stops. If it stops nothing, it is decoration.
- Most of my lines had a job: stop bad code, cut chatter, keep risky actions with me. Two did not.

## The chart

I sit at the top, then a Chief of Staff. Under it are a Bot Designer, a Researcher and a Digest Clerk with its domain bots. The Bot Designer runs an Ops Auditor and a Release Manager, and the Release Manager runs the checkers: Build Checker, Compliance Gate and Code Auditor. The Builder sits outside it all. It does the fixes and opens the pull requests.

## What each line is for

This is what each line was designed to stop. Four weeks later I audited how the chart had really run.

- **Checkers to Release Manager:** stops code that fails a build or a rule from being called ready.
- **Release Manager to Bot Designer:** stops the running commentary. One summary per pull request per commit.
- **Domain bots to Digest Clerk:** stops separate status pings. One digest.
- **Bot to manager:** stops routine approval requests reaching me. A manager's instruction counts as clearance, with exceptions.
- **Chief of Staff to me:** stops the bots acting alone on merges, production database writes, public posts and purchases. Those are mine by rule.

## The two that checked nothing

- **Release Manager to the main code (the hold that held nothing):** It looked like a lock. It wrote "hold" on a board, but nothing connected that board to the code, so a merge could go straight past it.
- **Ops Auditor to Bot Designer (the watcher with no power):** I had not given it anything to halt, fail or hand off. What its job is, next to the other auditor, was still an open question on my roster.

## Moving a box

The chart changed during the day.

- First the Build Checker moved under the Release Manager. Its own deploy watch was paused.
- Then the Release Manager started dispatching the Compliance Gate.
- Last, the checkers became pull-request-only. Deploy watching moved out of the chart entirely, to the Builder.

## The after-action report

On 19 November I had my Chief of Staff interview the bots and write up where work fell off the map.

- **The gates were walked around.** Two pull requests on my site were never checked. Four more, across the site and my app, were merged with a halt still open, because I overrode them.
- **"Check again after a push" was only a written rule.** Nothing enforced it, so a later commit could skip the checkers. A merge could also land between two scheduled runs.
- **The chart I drew was not the chart that ran.** The code-checking branch had been frozen since a usage pause on 23 October, and the Chief of Staff was handing work straight to the specialists. The written chart was never updated, so two rules that contradicted each other both looked official.

The common shape: a rule was written down, nothing enforced it, and nobody outside that line read the output. The fix the report proposed was a required check on the code itself, where a pull request only counts as good while the commit being merged is the commit that was checked.

## What I would do differently

1. **Every line needs a rejection condition.** If you cannot say what it drops or rejects, remove the line.
2. **Every box needs its own verb.** _Find_, _fail_, _halt_, _dispatch_. Without one, a bot drifts into another bot's work.
3. **Never confuse a label with a gate.** If nothing enforces it, it is a comment.
4. **Prune the decoration.** If an auditor has nothing it can stop, take it off the roster.

## Try it yourself

```txt
Run this on every line of your agent chart:
- From: (source agent)
- To: (target agent or human)
- What crosses: (diff, finding, approval request)
- Rejection condition: (when exactly is it blocked?)
- Enforced by: (a branch rule, a permission, or only a label)

If the rejection condition is blank, the line is theatre.
If it is only a label, it will fail under pressure.
```

It was drawn like a company. A line only counts when it can stop something.
