# FirstPass — Contract Triage Co-pilot

A first-pass triage system for a small in-house legal team. It compares inbound contracts
against the team's **playbook** and routes them: 🟢 fast-track · 🟡 redline · 🔴 escalate —
so lawyers spend their time on the 20% that needs judgement, not the 80% that's boilerplate.

### ▶︎ **[Open the live demo →](https://funkdoctor1977.github.io/firstpass-contract-triage/)**
No install, nothing to download — the working app opens in your browser. Click through the three
sample contracts in the queue (a clean NDA 🟢, an order form 🟡, an aggressive NDA 🔴).

> New here? Open **[`START-HERE.md`](START-HERE.md)** first, or just hit the live demo above.

## Contents

```
FirstPass-Contract-Triage/
├── START-HERE.md        ← read this first (2 min)
├── index.html           ← the working demo — double-click, no install
├── STRATEGY.md          ← the thinking: reframe, guardrails, rollout, metrics
├── HOW-I-BUILT-THIS.md  ← the making-of: how I assessed it & used AI to deliver in ~1 hour
├── playbook.md          ← the team's standard positions (the real lever)
├── samples/             ← three synthetic contracts (🟢 / 🟡 / 🔴)
│   ├── 01-mutual-nda-standard.md
│   ├── 02-order-form-amber.md
│   └── 03-mutual-nda-aggressive.md
└── engine/
    ├── system-prompt.md ← the exact instructions given to the model
    ├── review.mjs       ← runnable engine (Node 18+, no dependencies)
    └── outputs/         ← example engine output (structured JSON)
```

## Running the demo

**Offline (zero setup):** double-click `index.html`. Three sample contracts are pre-triaged.
Click between them, open the tabs (Overview / Clause analysis / Redlines / Reviewer memo),
approve the green one, escalate the red one.

**Live (optional):** in the app, click **Run live ▸**, paste an
[Anthropic API key](https://console.anthropic.com), and paste any contract. It sends the text
plus a compact version of the playbook to Claude and renders the real result (the full
`playbook.md` is used by the command-line engine). The key stays in your browser.

**Command line (optional):**
```bash
export ANTHROPIC_API_KEY=sk-ant-...
node engine/review.mjs samples/02-order-form-amber.md
```
Prints the structured triage JSON for that contract.

## How it works

The engine returns **structured JSON** (schema in `engine/system-prompt.md`), where every flag
references a **playbook rule ID**. The UI renders that schema — so the offline demo and the live
path look identical, and every decision is auditable. Improving behaviour means editing
`playbook.md`, not the code.

## Design principles

- **Triage, don't read.** Filter the queue; protect human attention.
- **Never auto-approve.** The strongest outcome is "fast-track for a human's signature."
- **Escalate when unsure.** Low confidence or any reject-level term goes to a named human.
- **The playbook learns.** Every human override should feed back in, so auto-clear rates climb.

## Notes

- Sample contracts are synthetic — no real or confidential data.
- This is a prototype to demonstrate the approach, not production software.
- Model: `claude-sonnet-4-6` by default (set `FIRSTPASS_MODEL` to change).

*Built by Asim Shahzad for the AI Pioneer task.*
