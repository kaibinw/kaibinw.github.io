---
topic: vault
date: 2026-12-22
tags: [pipeline, agentic-engineering]
draft: false
---

# My link checker reported 184 broken links. The pages I look after had five.

_The same check, run three times in six months, gave me 13, 134 and 184. The number was never the finding._

I have run the same kind of check on my vault three times in under six months. On 14 May it reported 13 broken links. On 13 August it reported 134. On 23 October it reported 184.

If I had read those as a trend, I would have concluded that my vault was rotting faster each time. It was not. The first number was mostly wrong, the second was mostly right, and the third was a question about what I had pointed the check at.

## TL;DR

- A health check's number means nothing without its **scope** and its **false-positive modes**. Print both next to the count.
- A checker that cries wolf trains you to ignore it. Ten of the 13 broken links in May were fake.
- The real breakage in August had one cause: **a folder move**, not a pile of typos.
- In October the headline fell from 184 to 5 as I narrowed the scope. Each step has a reason.
- **Check your own theories.** I guessed the cause of the false alarms, tested it, and was wrong.
- The checker needs its own checks. I found two defects in my own audit skills while rewriting them.

## May: ten fake

On 14 May the check reported 13 broken links. Ten of them were false.

My notes app writes a link inside a table cell as `[[page\|label]]`, with a backslash before the pipe, so the table does not break. My script read the backslash as part of the page name. It went looking for a page called `page\` and did not find it. Ten of my links failed this way, and every one of the pages existed.

The same run flagged 4 clippings as never ingested. All four were false as well. The script matched clipping filenames against page titles, and a page and the file it came from rarely share a name.

Three of the thirteen links were real. I created two stubs and fixed the orphans. On 20 May I patched the link pattern so it stopped swallowing the backslash.

## August: the real ones

On 13 August I asked for a vault-wide clean-up. The check flagged 134 broken links. After discounting the known false-positive modes, 117 were real.

That was not a regression. It was one earlier decision showing up late. I had moved a project folder into an archive, the pages moved cleanly, and about 90 links that pointed at them did not follow. The fix was to repoint them. The agent asked me first, and I said repoint, do not remove.

## October: a funnel

On 23 October I ran a rewritten version of the check across the whole vault for the first time. It reported 184 broken links. Here is where they went.

| Step | Broken links | What changed |
| --- | --- | --- |
| Whole vault | 184 | Everything with double brackets, in every file |
| Only links written in my wiki pages | 42 | 142 sat elsewhere: old logs, daily notes, raw clippings, the log itself and the index |
| Same, ignoring upper and lower case | 42 | Nothing changed. This was my theory, and it was wrong |
| Only pages I still look after | 5 | The other 37 are in a project tree I stopped maintaining, 170 pages |

I want to say something about that third row. When the count looked high I assumed the cause was capital letters: a link typed `acme` against a page named `Acme`. My notes app resolves links without regard to case, so I assumed my script should too. I rewrote the comparison and ran it again. Not one of the 42 resolved. The theory was reasonable and it was wrong, and I only know that because I tested it.

So the answer to "how many broken links?" is not 184. It is 5 unresolved links, pointing at 3 names, in the 132 pages I tend. The old tree and the old logs hold the rest.

## The checker needs checking

While rewriting my audit skills, I found two defects in my own checks.

- **A substring match.** The orphan check asked whether a page's name appeared anywhere in the index. A page called `Foo` counted as indexed if `Foo-Bar` was in the index, so it could miss real orphans.
- **A rule I had banned.** The deep scan looked for pages stuck in the statuses `in-progress` and `in-testing`. Those are not in my controlled list of statuses. My own audit was checking for values my own rules forbid.

Before I pointed the rewritten check at the real vault, I tested it on a copy with deliberate faults: broken links, orphans, a contradiction, a stale page, a raw log, a gap in the daily notes. All 13 checks fired. Two traps stayed quiet: a table link with an escaped pipe was not flagged, and the page `Foo` was correctly reported as an orphan even with `Foo-Bar` in the index.

## Where it is weaker than it looks

- **Five is a scoped number.** It leaves out 170 pages I stopped maintaining and every old log. Those links are still broken.
- **The index still says 178 pages.** I have not reconciled that line with these counts, so I would not quote it.
- **I tested the script, not the habit.** The fault test shows the checks fire. It does not show I will run them.

## What I would do differently

1. **Print the scope next to every number.** "184, whole vault" and "5, maintained pages" are different findings.
2. **Write the false-positive modes into the skill**, with the date you found each one.
3. **Test the checker on a copy with seeded faults** before trusting it on the real vault.
4. **Exclude retired material explicitly**, so it cannot hide real problems or invent fake ones.
5. **Attach a decision to every count.** If the number would not change what I do, I should not be running the check.

## Receipts

Counts from my log and from a check on 23 October 2026.

| Run | Reported | Real |
| --- | --- | --- |
| 14 May | 13 | 3 |
| 13 August | 134 | 117 |
| 23 October, whole vault | 184 | not counted |
| 23 October, wiki pages | 42 | not counted |
| 23 October, pages I maintain | 5 (3 names) | 5 |
| Ignoring case, wiki pages | 42 | 0 resolved |
| Seeded-fault test: checks that fired | 13 of 13 | n/a |

## Try it yourself

Before you trust a link check, paste this:

```txt
Run the link check three ways and show all three counts side by side:
1. across the whole vault,
2. only links written inside wiki/pages,
3. only wiki pages that are not in a retired folder.
For every link in the gap between 1 and 3, say which kind of place it sits in
(old log, daily note, raw clipping, index, retired folder) and whether it is worth fixing.
Test for upper and lower case differences before you tell me that is the cause.
Do not edit anything.
```

A count tells you where to look. It does not tell you how bad things are until you know what it counted.
