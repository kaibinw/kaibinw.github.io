---
topic: vault
title: I fixed a fact in three notes. Seven others kept the old one.
date: 2026-12-08
summary: A link says a page exists. A copied fact says it is still true. My notes had both problems by day five.
tags: [pipeline, agentic-engineering]
# image: /assets/og/my-post.png   # optional custom link-preview image; default is the generated card in blog/og/
draft: false
image: /assets/og/blog/fixed-a-fact-in-three-notes.jpg
thumb: /assets/thumbs/fixed-a-fact-in-three-notes.jpg
---

# I fixed a fact in three notes. Seven others kept the old one.

_A link says a page exists. A copied fact says it is still true. My notes had both problems by day five._

On 3 May 2026, five days after I started my vault, I asked my agent to read every link in it. The log calls it a link pass: 55 pages swept, 26 pages touched, no page created or deleted.

Most of the 26 edits were small. One was the most important fix of the first week. On day one I had corrected a fact about my job on three pages. Seven other pages still carried the old version.

## TL;DR

- A **link** is a promise that a page exists. A **copied fact** is a promise that it is still true. Both go stale.
- State a fact once and **link to it**. Seven pages repeating one fact means seven places to fix.
- **Link first, then create the stub.** A link to a page that does not exist yet is a ghost, and ghosts pile up.
- **A move is an edit to every page that links to it.** I broke about 90 links in one folder move.
- When a link breaks, **repoint it. Do not de-link it.** Removing the link removes the evidence.
- A script finds links to pages that do not exist. It cannot find a page that says something false.

## Day four: the first lint

On 2 May I ran the first lint my log records. It reported 8 broken links and 1 orphan page.

Several of the broken links pointed at people, a tool and a company I had mentioned and never given a page. I created four short stubs for them, each marked as a stub or as developing. One broken link was my own mistake. I had typed the title of a dashboard view in double brackets, as if it were a page. It was a label, not a thing, so I removed the brackets.

After the fixes the count was 0 broken links and 0 orphans. Three clippings I had saved were still waiting to be ingested. I deferred them.

That was the easy day. Every link failed in a way the script could see.

## Day five: the sweep

The next day I asked for something the script cannot do. Read every page, follow every link, and tell me whether it makes sense.

The agent touched 26 pages. Almost all the edits were links added where a page mentioned a thing that had its own page and did not link to it. It also did three smaller jobs:

- It replaced one link that pointed somewhere wrong with the right one, because I said so.
- It added missing "related" links so topic pages pointed at each other.
- It flagged three ghost links, names with no page yet, as candidates for new pages.

Then it found the contradiction.

## The seven pages

On 29 April, while filing a document about a tool, I noticed the vault had one fact about my job wrong. The log records a correction to that fact across three pages: my profile page and the pages for the two companies involved. I fixed what I was looking at and moved on.

Five days later the sweep found seven more pages that still said the old thing: a career page, a study page, and five pages about companies I had been looking at.

None of those pages was badly written. They had picked up the fact before I corrected it, and nothing told them it had changed. The agent fixed all seven in that pass. The log marks it as the most important fix of the day.

Notice what a script would have done with this. Nothing. Every one of those pages linked to real pages and had good frontmatter. The links were fine. The facts were wrong.

## The move that broke ninety links

On 13 August I asked for a vault-wide clean-up of broken links. The check flagged 134. After discounting the script's known false positives, the real count was 117.

The cause was not typos. Earlier I had moved a whole project folder into an archive. The pages moved cleanly. The links pointing at them did not. About 90 inbound links, spread across more than a dozen pages, still pointed at the old location.

I had a choice. I could remove the links, or point them at the new location. I chose to repoint, and I confirmed it first. Removing a link throws away the fact that two pages once belonged together.

Moving a page is not a filing action. It is an edit to every page that links to it.

## Where it is weaker than it looks

- **I fixed the seven by hand.** Nothing stops the next corrected fact from spreading the same way.
- **Ghost links are still here.** On 23 October the pages I actively maintain still hold 5 unresolved links, pointing at 3 names with no page.
- **The sweep was a one-day read.** It found what it found. I have not asked for another full read since.

## What I would do differently

1. **State each fact once** and link to it from everywhere else.
2. **Create the stub when you write the link**, in the same edit.
3. **Run the link check right after any move**, not weeks later.
4. **Repoint before you remove.** Ask the owner of the page first.
5. **Read the pages at least once.** A script can only tell you that a link works.

## Receipts

Counts from my own log and from a check on 23 October 2026.

| Measure | Result |
| --- | --- |
| First lint, 2 May | 8 broken links, 1 orphan, then 0 and 0 |
| Stubs created that day | 4 |
| Link sweep, 3 May: pages swept | 55 |
| Pages touched | 26 |
| Pages created or deleted | 0 |
| Pages I corrected on 29 April | 3 |
| Pages still carrying the stale fact on 3 May | 7 |
| Ghost links flagged that day | 3 |
| Vault-wide check, 13 August: flagged | 134 |
| Real broken links that day | 117 |
| Inbound links broken by one folder move | about 90, across more than a dozen pages |
| Unresolved links in my maintained pages, 23 October | 5 links, 3 names |

## Try it yourself

After your first two weeks of notes, paste this:

```txt
Read every page in the wiki and follow every link. Do not edit anything yet.
Report four lists:
1. Links that point at a page that does not exist (ghosts), with the page that holds each.
2. Facts that appear on more than one page, and whether the copies agree.
3. Pages that mention something with its own page but do not link to it.
4. Pages that should be linked from the index and are not.
For each fact that appears more than once, propose which page should own it and which pages should link to it instead.
```

A link checks out when the page exists. A fact checks out when you have read it. I needed both.
