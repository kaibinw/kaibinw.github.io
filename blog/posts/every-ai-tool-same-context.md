---
topic: bots
summary: "A handful of AI tools from four companies, none able to talk to another. My stack, and how I get the same context into each one."
date: 2026-12-17
image: /assets/og/blog/every-ai-tool-same-context.jpg
tags: [pipeline, agentic-engineering]
draft: false
thumb: /assets/thumbs/every-ai-tool-same-context.jpg
---

# How I give every AI tool the same context.

_My stack, and how I get the same context into each one._

Every AI tool I use starts a session knowing nothing about me. That was fine when I used one. I now use several, from Anthropic, Google, Meta and xAI, and none of them can talk to another. The hard part isn't picking the tools. It's getting each one the context it needs, and getting what it learns back to the others.

Here is how I solved it: one source of truth, one bridge into it, and one rule holding it together. A couple of connections are still on trial, and I'll say which.

## My AI stack

Four tools do the real work. Each one has a single job, and the context it needs follows from that job.

| Tool | Job | Context in | Work out |
| --- | --- | --- | --- |
| Claude Code | COO: the vault, the code, the board's rules | Lives in the vault | Files into the vault |
| Claude Duet | Ideas on my phone, specs | The board | Rows on the board |
| Antigravity | Mac apps, blog thumbnails | A rules file on disk, plus filed specs | A log on disk, a row on the board |
| Gemini | Thinking partner, research, study | The agent bridge | I carry it back (on trial) |

**Claude Code is the COO.** It works inside my notes every day, so it has the fullest picture of anyone, and it is the only tool allowed to write there.

**Duet keeps tabs.** It's the tool in my pocket, and it has been the best at holding the thread: capturing an idea, checking it against the board and turning it into a spec I can hand on.

**Antigravity's loop works.** It reads its rules file from disk at the start of every session, builds only from specs that have been filed, logs what it did next to the code, and leaves a row on the board. Context goes in from disk and comes out on the board. That's the shape I want for every tool.

**Gemini runs on an agent bridge,** a little more on this below.

## One source of truth, one bridge

Everything I know about my projects lives in a notes vault on my Mac: specs, decisions, logs, what's left to do. Claude Code works inside it every day, so it has the fullest picture of anyone.

The other tools can't reach the vault, and I don't want them to. Several tools writing to one set of notes is how you end up with five versions of the truth. So the vault has one librarian, and the rest get a bridge: a shared notes workspace with two tables. **Agent Events** takes anything that should end up in the vault, such as a spec, a finding or an update. **Vault Questions** takes things only the vault can answer, like "what did we decide about X".

The rule that makes it work: **a row is a proposal until Claude Code files it.** It writes the note into the vault, marks the row "Filed to vault" and records where it went. If the board and the vault disagree, the vault wins.

## The manual sits on the board

Context isn't only facts. It's also how I like to work. So above the tables there's a manual written for any AI that opens the page: who I am, where the truth lives, what each tool may and may not do, and how to write a row. Every tool that reads the board reads the same manual. I don't have to brief every tool separately.

Each row carries two scores, **Value** (5 acts on a goal now, 1 is trivia) and **Confidence** (5 checked against a source, 1 a guess). Each row also ends with a **Feedback** section, where I or Claude Code leave a dated note to the tool that wrote it. Each tool checks for its own open notes when it starts a session. Feedback that keeps coming up gets promoted into the manual. It is the cheapest way I've found to teach a tool something and have it stick.

## Gemini and the agent bridge

Gemini is the one tool that can't reach the board, so I built it a way in.

The agent bridge is a small script that reads my notes and prints one block of text, about 1,500 tokens, that I paste at the start of a Gemini chat. It pulls from five places: who I am, how I like to work, the rules my notes run on, the newest entries in my log, and the projects and posts in flight. It is just as deliberate about what it leaves out: my employer, my family, anything about money. A snapshot of my context, not a copy of my notes.

The block opens by saying it's a snapshot, not a set of rules, and that Gemini's job is to advise while I decide. It closes by asking Gemini to say back what it understood and which of my rules its advice touches. That echo is the check. If it can't say it back, the context didn't land.

To test it properly, I ran an interview. A fresh Gemini chat got the block, then a set of questions: list everything you think you know about me, tag where each fact came from (the block, your memory, general knowledge or your own guess), and name where you'd be most likely to make something up. The answers came back against my notes, line by line. It passed: Gemini picked up where the other tools were from that one paste.

The bridge also became the base for everything else. When I set up the board, I told Claude Code the bridge was working and to build on it. The manual on the board is the same idea, written once for every tool instead of pasted into one.

The way back out is what I'm trialling now. For the moment, I bring Gemini's answers to the board myself, and Claude Code files them like any other row.

## What I'm still trialling

- **A clear-out that doesn't wait for me.** The first time I counted, the board had ten rows on it and seven were waiting to be filed. The work was good, and most of it was already in the vault. It just hadn't been marked, because the daily clear-out ran when I asked for it. The changes below fix that.
- **Getting tools to ask.** Vault Questions is new. I'm working on getting every tool to ask before it guesses.
- **Context out, not just in.** A rules file or a pasted block gets a tool up to speed. Making sure what it learns comes back where the others can see it is what I'm working on now.

## What I changed

1. **The daily pass is a schedule now,** not a promise. It files what's new, sends back what needs work, answers questions and leaves a one-line summary on the board.
2. **The backlog is visible.** A "Waiting to be filed" tab sits on the board, grouped by tool, so a pile-up is visible to every tool, not just to me.
3. **Vault Questions got a worked example** in the manual: a tool unsure which colours are approved asks instead of guessing, and the answer comes back with the file it came from.

The next step is taking myself out of the loop. Duet already keeps tabs. It can watch that backlog and raise it before I notice.

## Two free extras

Two more tools sit at the edge of the stack. Neither does project work, and both are free.

**Meta Muse** can read and write the board, so it's next on trial. Mostly, though, it's there because my daughter loves talking to my cute avatar.

**Grok** rides along in the car as a voice companion, mostly for its calming voice. Anything worth keeping from those drives, I carry over through Duet.

## Try it yourself

All of this came from one brief. On 11 December I opened Claude Code in my vault and gave it the job. This is that brief with my private details taken out. Swap in your own tools and paste it into whichever assistant already lives in your notes:

```txt
Act as the Chief Operating Officer. You manage my notes, so you hold the
most complete knowledge and the single source of truth for everything.
You set the workflows for the other tools: [list your tools].

I need:
1. A clean-up of my shared workspace. Archive anything stale into my
   notes for safekeeping. Use one table as the bridge.
2. A clean workflow for handing information to and from you and my notes:
   a structure for prose, questions and things that need storing, a rating
   scale that helps us sort it, and a short method for storing it all.
3. At the top of that board, instructions written for any model on how we
   run it. This is my "about me" file for tools that can't read my notes.
4. A feedback section on every item a tool writes, so we can improve
   each tool as we go. The first few days will be messy. That's fine.

Here are the tools, each with its role, its inputs and outputs, and what
it must never touch: [one line per tool].

Ask me anything before you start.
```

The last line matters most. It asked me a handful of questions first, and the answers became the manual.

My tools still can't talk to each other. They don't need to. They need the same context going in, and one place for what they learn to come back to.
