# 👋 Start here

Thank you for reading this. You asked candidates to show how AI could help your legal team
clear its contract review queue. Rather than just describe it, I built a small working version
you can click through in two minutes.

## The 60-second version

Your queue is mostly **standard contracts, 80% boilerplate, with edits you've seen before** —
and the bottleneck is **human reading time**, which doesn't scale and spikes at quarter-end.

**FirstPass** turns "read every contract" into **"triage every contract"**:

- 🟢 **Clears** the boilerplate for fast-track signing
- 🟡 **Pre-drafts the redlines** you'd make anyway
- 🔴 **Escalates** the genuinely tricky ones to a human — with a structured brief, not a blank page

A human always signs. Nothing is auto-approved. Every flag is explainable.

## What to open, in order

1. **`index.html`** — **double-click it.** Opens in your browser, no install. Click through the
   three contracts in the queue (a clean NDA 🟢, an order form 🟡, an aggressive NDA 🔴). This is
   the prototype. *(Optional: hit "Run live ▸" and paste a Claude API key to run it on your own
   contract in real time.)*
2. **`STRATEGY.md`** — the thinking: the reframe, the guardrails, a rollout plan, and how I'd
   measure success.
3. **`playbook.md`** — the heart of it: your standard positions as machine-readable rules.
4. **`HOW-I-BUILT-THIS.md`** — the making-of: how I assessed the task and directed AI to
   build, QA, and verify the whole thing in about an hour.
5. **`samples/`** — the three example contracts the demo uses.
6. **`engine/`** — the actual prompt and a runnable script, for anyone who wants to see under the hood.

## Honest note

The sample outputs are baked in so the demo runs with zero setup. The engine is real — point it
at your own (sanitised) contracts with an API key and it regenerates them live. It's a first
pass, not a lawyer: built to triage and draft, and to escalate the moment it's unsure.

Built in an afternoon — which is rather the point. This is buildable now.

*— Asim Shahzad*
