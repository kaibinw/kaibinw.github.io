---
topic: models
summary: "Antigravity built me a working kanban app in seconds. Making it the board I actually use took two hours, a brief, my own references, and a vault that already knew my to-do list."
date: 2026-12-15
tags: [agentic-engineering]
draft: false
image: /assets/og/blog/antigravity-kanban-project-tracker.jpg
thumb: /assets/thumbs/antigravity-kanban-project-tracker.jpg
---

# I used Antigravity to build a kanban project tracker

_Antigravity built me a working kanban app in seconds. Making it the board I actually use took two hours, a brief, my own references, and a vault that already knew my to-do list._

I'm testing Antigravity right now, and I want to start with the honest part: it is incredible. I pointed it at an empty folder, asked for a Mac app that tracks all my projects on a kanban board, and before my coffee cooled I had a working app on my screen. Getting it to where I wanted it took a two-hour session, seven rounds of it.

If you are just starting out with AI, that moment is worth experiencing for yourself. Building a real app no longer takes a team or a semester. It takes an afternoon and a clear idea of what you want. The catch is the second half of that sentence.

## Easy to build, harder to steer

A working app and a useful app are not the same thing. The first version did everything a kanban board does. It just didn't know anything about how I work, and that part only I could supply.

**The brief came from old frustrations.** I've used kanban boards for years, and every one of them dies the same way: updating it is a chore, so it goes stale. So the real brief wasn't "a kanban board". It was a board that keeps itself current.

**I picked the references.** I gave Antigravity a board design I liked on Dribbble, then a video of [OpenBoard](https://github.com/igorsyrbu/openboard), Igor Syrbu's native Mac dashboard for AI coding agents, and told it to build something similar, features and all. OpenBoard is open source, but none of its code is in mine: Antigravity built it from what the video showed. Those references did more work than any prompt I could have written. Spaces per project, a command palette, an overview of what's overdue: all of it came from showing rather than describing.

**The MCP server was a happy accident I leaned into.** OpenBoard came with an MCP server, a way for AI agents to read and write the board directly. That changed what the app was for, so I steered it there on purpose.

**Then I used it and pushed back.** Every round after that came from living with the app. Add a settings menu. Let me collapse the sidebar. Keep the add-task window minimal. Quieter cards, less text in my face. Right-click to edit. Deleted tasks go to a hidden Bin so I can get them back. None of that was in a reference. It came from using the board and noticing what annoyed me.

## The board that filled itself

Here is the part I didn't expect. I had spent months working with Claude inside my vault, my notes folder, building features, logging what was left and planning what came next. Without ever setting out to, I had written down every outstanding task I had.

So I didn't sit there typing cards. I pointed Claude at the board through that MCP server and asked it to fill the board from what the vault already knew. It did, project by project.

The first pass also showed me what was missing. When Claude tried to set up my projects, it couldn't create a space or tick off a checklist item. The server only had eight tools, and a task filed under a space that didn't exist quietly landed in the first one. I had Claude write up the gaps, took that list back to Antigravity, and checked the rebuild: 26 tools, and a missing space now returns an error. Adding tags later took it to 27.

|What I did|What Antigravity did|What I got|
|---|---|---|
|Wrote a brief from years of stale boards|Built a working Mac app in seconds, then reworked it over two hours|A board shaped around how I work|
|Picked the references, then gave feedback from daily use|Turned a design and a video into real screens, then tightened them|Spaces, a command palette, an overdue overview|
|Had Claude audit the MCP server and list the gaps|Rebuilt the server from that list|27 tools, and a board my vault fills by itself|

## Try it yourself

You don't need to be a developer to do this. You need to know what you want, and be willing to check what comes back.

1. **Start from a frustration, not a feature list.** What keeps going wrong with the tool you use now? That's your brief.
2. **Collect three to five references.** Screenshots, videos or apps you like. Show the builder; don't just describe.
3. **Ask for a first version, then use it for a day.** Your notes from that day are the next prompt.
4. **Give a second AI the job of checking.** Ask it to use the app and list what's missing or wrong. Take that list back to the builder.
5. **Keep your plans somewhere an AI can read.** That was the real win for me: the board filled itself because the vault already knew what I had to do.

The question worth asking before you start:

**Do I know what I want this to be, or am I hoping the AI will decide for me?**

If you know, Antigravity will get you there faster than you'd believe. If you don't, you'll still get an app. It just won't be yours.

So, thank you, Antigravity. You made the building feel easy. The steering is still my job, and I'm glad it is.
