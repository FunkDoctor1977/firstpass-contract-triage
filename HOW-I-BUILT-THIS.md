# How I built this — and why I'm showing you

I'm including this on purpose. The role is "AI Pioneer," so the most useful thing I can show
isn't just *what* I made — it's *how* I worked. This whole package was assessed, built,
adversarially reviewed, and verified in **about an hour**, by directing AI agents end-to-end.

I'm not hiding that. Directing AI to produce a real, checked result quickly **is the skill** —
and it's exactly what I'd bring to your team. The AI gave me speed; the thinking, the legal
framing, the guardrails, and every judgement call were mine.

---

## 1. How I assessed the task (≈ first 10 minutes)

I didn't start by building. I started by finding the real bottleneck.

- I read your brief closely and pulled out the load-bearing phrase: **"edits we've seen
  before."** That told me this isn't a "read contracts with AI" problem — it's a **playbook +
  triage + memory** problem.
- I reframed the goal from *"summarise contracts"* (still leaves a human reading everything)
  to **"triage contracts"** — filter the queue so lawyers only spend judgement on the 20% that
  needs it.
- I decided the demo had to do three things at once: **work instantly** (so it lands even if
  no one runs code), **be genuinely real** (an actual engine, not a mockup), and **show legal
  judgement** (human-in-the-loop, nothing auto-approved). That shaped every later decision.

## 2. How I built it (≈ next 35 minutes)

I worked as the director, using AI as the build team:

1. **Designed the system** — the playbook as the lever, the 🟢/🟡/🔴 triage, the structured-JSON
   engine so the offline demo and the live path render identically.
2. **Generated the assets** — three synthetic contracts (a clean NDA, an order form, an
   aggressive counterparty NDA), the playbook, the reviewer memos, and the working web app —
   directing the AI, then correcting the legal content where my judgement differed.
3. **Built the prototype** — a single self-contained `index.html` (zero install) with an
   optional live mode that calls Claude on any pasted contract.

## 3. How I checked it (≈ final 15 minutes — the part most people skip)

This is the bit I most want you to see, because it's how I'd treat your real contracts:

- **I ran a separate QA agent** whose only job was to *adversarially* hunt for mistakes —
  spelling, broken logic, numbers that didn't add up, legal inconsistencies a real in-house
  lawyer would catch.
- It found genuine defects: a KPI that didn't reconcile (I'd written "~50 min" when the
  contracts summed to 55), a "five reject-level terms" line that actually listed six, and a
  divergence between two of the outputs. **I fixed all of them.**
- **I then verified the running app in a real browser** — no console errors, every contract
  rendering, the numbers reconciling — before zipping.

Find the bottleneck → build the smallest thing that moves it → **adversarially check your own
work** → ship. That loop is the point.

---

## What was me vs. what the AI accelerated

| Mine (judgement) | AI's (speed) |
|------------------|--------------|
| The reframe: triage, not read | Drafting code, copy, and sample contracts |
| The guardrails: never auto-approve, escalate when unsure | Generating the structured JSON engine |
| The legal positions in the playbook | Producing the UI and wiring the interactions |
| Deciding to run an adversarial QA pass at all | Executing the QA review and surfacing defects |
| Every fix-or-don't decision on the findings | Applying the edits I approved |

## What I'd do next with more time

- Wire the playbook's **learning loop** so every human override updates the rules automatically.
- Add an **email/upload intake** so contracts triage themselves on arrival.
- Run the engine against a batch of **real (sanitised)** contracts to measure precision/recall
  on the flags before it ever touches the live queue.

---

*The honest version of "how" is more impressive than the secret version — and it's the version
that tells you what I'd actually be like to work with.*

*— Asim Shahzad*