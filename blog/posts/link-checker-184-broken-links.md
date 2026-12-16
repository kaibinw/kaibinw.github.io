---
topic: vault
summary: "I had a theory for why the count was so high. I tested it, and it was wrong."
date: 2026-12-28
tags: [pipeline, agentic-engineering]
draft: false
image: /assets/og/blog/link-checker-184-broken-links.jpg
thumb: /assets/thumbs/link-checker-184-broken-links.jpg
---

# My link checker reported 184 broken links. My own pages had five.

_I had a theory for why the count was so high. I tested it, and it was wrong._

My link checker told me **184** links in my vault were broken. When the count looked that high, I was sure I knew why: capital letters, a link typed `acme` against a page named `Acme`. I rewrote the comparison and reran it on the links in my wiki pages. It rescued none.

I was wrong about the cause. The real problem was what I had pointed the check at. Narrowed to the pages I still look after, it was five.

## TL;DR

- A health check's number means nothing without its **scope** and its **false-positive modes**. Print both next to the count.
- A checker that cries wolf trains you to ignore it. My first run was mostly fake.
- The real breakage in a later run had one cause: **a folder move**, not a pile of typos.
- **Check your own theories** before you act on them.
- The checker needs its own checks. I found defects in my own audit skills while rewriting them.

## May: mostly fake

In May, an older version of the check had reported a handful of broken links. Most of them were false.

My notes app writes a link inside a table cell as `[[page\|label]]`, with a backslash before the pipe, so the table does not break. My script read the backslash as part of the page name. It went looking for a page called `page\` and did not find it. Every one of those pages existed.

The same run flagged some clippings as never ingested. Those were false as well. The script matched clipping filenames against page titles, and a page and the file it came from rarely share a name.

I created stubs for the real ones, fixed the orphans and later patched the link pattern so it stopped swallowing the backslash.

## August: mostly real

In August I asked for a vault-wide clean-up. This time the check flagged far more, and after discounting the known false-positive modes most of it was real.

That was not a regression. It was one earlier decision showing up late. I had moved a project folder into an archive, the pages moved cleanly, and the links that pointed at them did not follow. The fix was to repoint them. The agent asked me first, and I said repoint, do not remove.

## October: a funnel

In October I ran a rewritten version of the check across the whole vault for the first time. Here is where the broken links went.

- **Whole vault:** everything in double brackets, in every file.
- **Only links written in my wiki pages:** most of the count vanished. It had been sitting in old logs, daily notes, raw clippings and the index.
- **Same, ignoring upper and lower case:** nothing changed. That was my theory.
- **Only pages I still look after:** five. The rest were in a project tree I stopped maintaining.

So the answer to "how many broken links?" is five, in the pages I tend. The old tree and the old logs hold the rest.

## The checker needs checking

While rewriting my audit skills, I found defects in my own checks.

- **A substring match.** The orphan check asked whether a page's name appeared anywhere in the index. A page called `Foo` counted as indexed if `Foo-Bar` was in the index, so it could miss real orphans.
- **A rule I had banned.** The deep scan looked for pages stuck in the statuses `in-progress` and `in-testing`. Those are not in my controlled list of statuses. My own audit was checking for values my own rules forbid.

## Where it is weaker than it looks

Five is a scoped number. It leaves out the retired project tree, the index and every old log. Some of those links may matter, and they are still broken. And fixing a checker does not mean I will run it.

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

A count tells you where to look, not how bad things are. Print the scope next to every number.
