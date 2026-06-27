# FirstPass — How AI helps the legal review queue
### A strategy brief (and a working prototype you can click)

---

## 1. The problem, in your words

> *"Most are 80% boilerplate… the redlines and amends are usually questions and edits we've seen before… every single contract still gets read by a person, and the queue is usually longer than the day. End of month / end of quarter it gets overwhelming."*

Three things stand out:

1. **The work is repetitive** — standard contract types, mostly boilerplate, recurring edits.
2. **The bottleneck is human reading time**, and it's flat regardless of volume.
3. **The pain is spiky** — sales cycles dump the load at exactly the busiest moments.

This is not a "read contracts with AI" problem. It's a **throughput** problem.

---

## 2. The reframe that makes this work

The instinct is "use an LLM to summarise each contract." That helps a little, but it still
leaves a human reading everything to decide what matters.

The leverage is in the phrase **"edits we've seen before."** That means the team already has,
implicitly, a set of standard positions. Make those explicit and machine-readable — a
**playbook** — and the job becomes:

> **Triage, not read.** Compare each contract to the playbook, and route it:
> 🟢 **clears** (boilerplate, fast-track) · 🟡 **needs known redlines** · 🔴 **escalate** to a human.

That single move converts an open-ended reading task into a **filter** that protects the
scarcest resource — a lawyer's attention — and concentrates it on the 20% that actually
needs judgement.

---

## 3. How FirstPass works

```
   Contract in                 ┌─────────────────────────────┐
  (email / upload)  ─────────► │  1. Classify type & parties │
                               │  2. Compare clause-by-clause│ ◄── PLAYBOOK
                               │     to the playbook         │     (the team's
                               │  3. Triage 🟢 / 🟡 / 🔴      │      standard positions)
                               │  4. Draft redlines (🟡)     │
                               │  5. Write 1-page memo       │
                               └──────────────┬──────────────┘
                                              ▼
        🟢 Fast-track          🟡 Approve w/ redlines        🔴 Escalate + brief
        → human signs          → human checks & sends        → senior counsel decides
                                              │
                                              ▼
                               6. Human decision feeds back → playbook gets smarter
```

Everything the engine produces is **structured JSON tied to a playbook rule ID** — so every
flag is explainable ("flagged under B3: renewal exceeds our 12-month cap"), and the same
engine renders identically offline and live. See `engine/system-prompt.md`.

---

## 4. What I actually built (in the box)

| File | What it is |
|------|-----------|
| **`index.html`** | A working triage co-pilot. Double-click it — no install. Three real sample contracts, triaged 🟢🟡🔴, with clause analysis, suggested redlines, and a reviewer memo. Click **Run live ▸** to regenerate against Claude with your own key. |
| **`playbook.md`** | The team's standard positions as machine-readable rules — the real lever. |
| **`samples/`** | Three synthetic contracts: a clean NDA, a customer order form, an aggressive counterparty NDA. |
| **`engine/`** | The system prompt + a runnable Node script (`review.mjs`) — the genuine engine. |

The prototype took hours, not weeks. That speed *is* part of the answer: this is buildable now.

---

## 5. Guardrails — why a legal team can trust it

This is the part most AI demos skip, and the part legal teams care about most.

- **Nothing is ever auto-*approved*.** The strongest outcome is "fast-track for **a human's** signature." The AI sorts the queue; people still sign.
- **🔴 always reaches a named human** with a structured brief — never silently cleared.
- **Low confidence ⇒ escalate**, regardless of colour. The system is built to over-refer, not over-reach.
- **Every flag is auditable** — it points at a specific playbook rule. No black box.
- **Unknown contract types escalate** rather than guess.

The design principle: **AI for recall and speed; humans for judgement and accountability.**

---

## 6. Rollout — crawl, walk, run

| Phase | ~Timeline | What happens | Success looks like |
|-------|-----------|--------------|--------------------|
| **Crawl** | Weeks 1–3 | Shadow mode. AI triages every contract; humans still read everything and grade the AI. Tune the playbook. | We trust the 🟢 calls |
| **Walk** | Weeks 4–8 | 🟢 fast-track for spot-check only; 🟡 redlines pre-drafted; 🔴 escalated with briefs. | Reading time per contract drops sharply |
| **Run** | Quarter 2+ | Triage is the front door for standard contracts. Lawyers spend their day on the 20% that needs them. | The EOQ spike stops hurting |

We start where the risk is lowest (NDAs), prove it, then extend the playbook to the next type.

---

## 7. How we'd measure it

- **Throughput:** contracts cleared per lawyer-day (the headline number).
- **Cycle time:** receipt → signature, especially the EOQ tail.
- **Auto-clear rate:** % triaged 🟢 and confirmed correct — this should *climb* as the playbook learns.
- **Flag quality:** precision/recall on deviations vs. a human reviewer (catch the real issues, don't cry wolf).
- **Time reclaimed:** reviewer-hours saved → redeployed to higher-value legal work.

---

## 8. Honest limitations

- It's a **first pass**, not a lawyer. It triages and drafts; it doesn't advise or sign.
- It's only as good as the **playbook** — which is why the human-feedback loop is core, not a bolt-on.
- **Novel or non-standard contracts** are exactly where it should (and does) escalate.
- It needs a quiet **shadow period** to earn trust before it touches the live queue.

---

## 9. Why this fits an "AI Pioneer"

The brief asked how AI *could* help. I think the more useful answer is to **show it working**,
honestly — including where it shouldn't be trusted. The interesting move wasn't the model;
it was the **reframe** (triage over reading), the **playbook as a learning asset**, and the
**guardrails that make a cautious legal team say yes**. That's the pattern I'd bring to the
role: find the real bottleneck, build the smallest thing that moves it, and design the trust
in from day one.

*— Asim Shahzad*
