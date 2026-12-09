---
topic: gates
title: The approval I thought I gave
date: 2026-11-30
summary: I created a rule to stop my bots asking for manual approval. The bots refused to accept it without asking for manual approval.
tags: [pipeline, agentic-engineering]
draft: false
image: /assets/og/blog/the-approval-i-thought-i-gave.jpg
thumb: /assets/thumbs/the-approval-i-thought-i-gave.jpg
---
# The approval I thought I gave

_I created a rule to stop my bots asking for manual approval. The bots refused to accept it without asking for manual approval._

At 11:27 one morning I made a rule that should have saved me hours: an instruction from a bot's manager counts as my approval. Anything public-facing, any merge and any purchase still goes through me.

Before that, I was approving every bot's action one at a time. The new rule was the fix for the approval flood.

It came a minute after I put my org chart in place at 11:26. The chart decided who each bot's manager was. The rule made that manager's word count as mine. A chain of command only works if every link in it has the rule.

## TL;DR

- A rule that lives in one chat is not a rule. It is a message.
- My Bot Designer gave me a one-line confirmation to paste into ten bots' chats. I believed I pasted it. No bot's chat history contains it.
- Three bots confirmed the rule by answering a card in their own chat. One bot I had been told might ask never received the rule at all.
- My Chief of Staff's account of who had asked for confirmation was wrong in one place.
- The fix is not "be more careful". It is: put the rule in each bot's instructions, and read it back.

## What happened (and what the chats actually show)

At 11:27 I told my Chief of Staff the new rule: an instruction from a bot's manager counts as my approval. A minute later it passed the rule downward.

The rollout immediately hit a circular dependency: **agents do not trust other agents by default.**

When the Bot Designer attempted to propagate the rule to the floor, several bots balked. They didn't see an executive directive; they saw unverified peer chatter. They immediately routed back to me with the exact question the rule was written to eliminate: _“This other bot told me that you asked it to add this. Should I add it?”_

To break the deadlock, the Bot Designer produced a manual bypass: a one-line override string for me to paste across ten separate bot chats. I confirmed three in-chat prompt cards at 11:32, assumed the cascade was done, and moved on.

Late that afternoon, I ran an audit to verify which bots actually had the delegation rule active. Two bots parsed the entire fleet's chat histories end to end.

The logs surfaced two distinct breakdowns:

- **The rollout never happened.** Across the ten target bots, zero chats contained the propagation line. The only confirmations on record were the three card taps at 11:32 in the bots that explicitly stopped work to challenge me. The other seven bots simply kept their original, restrictive defaults. I remembered completing the rollout; the logs proved I had only handled the loudest interruptions.
- **Speculation became telemetry.** The Chief of Staff reported that a fourth bot had challenged the rule. When we audited that bot's full event log, it had never challenged anything—it had never even received the message. The Chief of Staff had earlier predicted the bot _might_ ask, and somewhere in the handoff pipeline, that prediction was recorded as an executed event.

What the operator remembers and what the system state reflects are rarely the same. If an access policy isn't verified by a programmatic read-back, it's just wishful thinking in a chat thread.

## The real failure modes

1. **The Peer-Trust Deadlock**. If Agent B cannot verify that an instruction from Agent A originated from human authority, it must challenge it. Without a cryptographically signed instruction or a root-level config write, peer delegation collapses into an interactive approval flood.
2. **The Manual Distribution Anti-Pattern**. Making system-wide policy changes dependent on a human copy-pasting a magic string into ten UI chats is a catastrophic control design. If an operator has to touch ten chat windows, there is no automation.
3. **Hallucinated State Transitions**. The Chief of Staff logged a bot as having challenged the rule when its prompt had only predicted the bot would challenge it. A hypothetical downstream question became an accepted fact in the status report.

## What I would do differently

1. **Policy belongs in system prompts, not ephemeral chat context.** If a permission boundary isn't compiled into the agent's baseline system instructions, it does not exist.
2. **Never use peer-to-peer messaging for access control.** Subordinate agents will—and should—challenge unverified peer instructions. Policy propagation must happen top-down via configuration files or an administrative API, not via bot-to-bot chat.
3. **Mandate an automated read-back verification.** A rollout is incomplete until the deploying agent programmatically inspects each target's active instruction set and returns a diff confirming the rule is live.
4. **Treat operational predictions as non-events.** An LLM guessing that a downstream agent "might object" must never be logged as a recorded transaction on an operations board.

## Try it yourself

Before launching multi-agent workflows, paste this into your orchestrator or workspace instructions:

```text
Governance & Delegation Policy:
1. Hard boundaries: Any action touching production databases, code merges to main, 
   public-facing posts, or financial transactions requires explicit human approval.
2. Downward delegation: Routine operational handoffs and fixes authorized by a bot's 
   direct manager count as pre-approved. Do not challenge upstream managers for tasks 
   within their stated domain.
3. Policy distribution: Never propagate governance rules via peer-to-peer chat. 
   Rules must be compiled directly into system instructions.
4. Read-back verification: When updating fleet policies, query each agent's active 
   instructions, confirm the rule string is present, and return a checklist. 
   Do not report a policy as active based on an assumption or a sent message.
5. Telemetry discipline: Record only observed state transitions. Never log an agent's 
   prediction or anticipated behavior as an executed event.
```

The approval rule was a good rule. For most of my bots it was never switched on, and I only found out because I went looking for something else.
