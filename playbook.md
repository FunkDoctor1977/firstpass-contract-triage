# Contract Playbook — Standard Positions

> This is the single most important file in the whole system.
>
> It encodes "the questions and edits we've seen before" as machine-readable rules.
> The AI doesn't *decide* anything — it checks each contract against these positions,
> the same way a paralegal would, and flags where reality differs from policy.
>
> **You own this file.** Every time a lawyer overrides the AI, that decision should be
> folded back in here. That is the flywheel: the playbook gets smarter every week,
> and the share of contracts that auto-clear keeps rising.

**Owner:** Head of Legal  ·  **Last reviewed:** Q2  ·  **Version:** 1.4

---

## A. Mutual NDAs

| # | Position | Standard (🟢 auto-clear) | Acceptable on review (🟡) | Reject / escalate (🔴) |
|---|----------|--------------------------|----------------------------|-------------------------|
| A1 | Mutuality | Mutual obligations both ways | One-way *in our favour* | One-way *against us* |
| A2 | Confidentiality term | 2–3 years post-termination | Up to 5 years | Perpetual (except genuine trade secrets) |
| A3 | Definition of Confidential Information | "Marked, or reasonably understood to be, confidential" | Narrower | "All information disclosed, whether or not marked" (over-broad) |
| A4 | Governing law | England & Wales | Counterparty's home jurisdiction in UK/EU/US | Any jurisdiction with no commercial nexus |
| A5 | Injunctive relief | Standard equitable relief clause | — | — |
| A6 | Indemnities | **None** in an NDA | — | Any indemnity obligation on us |
| A7 | Liquidated damages | None | — | Fixed-sum damages for breach |
| A8 | Return/destruction of materials | On request or termination | — | — |

## B. Customer Order Forms

| # | Position | Standard (🟢 auto-clear) | Acceptable on review (🟡) | Reject / escalate (🔴) |
|---|----------|--------------------------|----------------------------|-------------------------|
| B1 | Payment terms | Net 30 days | Net 45 (on approval) | Net 60+ |
| B2 | Liability cap | 12 months' fees, incl. confidentiality/IP carve-outs ≤ 2× fees | Carve-outs above 2× fees | Uncapped liability |
| B3 | Auto-renewal | ≥ 30 days' notice, ≤ 12-month renewal | — | < 30 days' notice, or > 12-month lock-in with no opt-out |
| B4 | Assignment | To affiliates/successors permitted | — | Free assignment to a competitor |
| B5 | Data protection | UK GDPR / DPA 2018 referenced where personal data is processed | — | No data-protection terms where personal data is involved |
| B6 | Indemnity scope | Mutual, capped (incl. standard IP carve-out ≤ 2× fees) | Carve-outs above 2× fees | Uncapped indemnity |
| B7 | Termination for convenience | 30 days' notice | 60 days | No exit right |

## C. Universal rules (apply to everything)

- **No clause is auto-*approved*.** The AI auto-*clears for fast-track sign-off* only when every position is 🟢. A human still applies the signature.
- **Anything 🔴 always goes to a named human** with a structured brief — never silently.
- **Low confidence ⇒ escalate.** If the AI's confidence is below "high", it routes up, regardless of colour.
- **Unknown contract type ⇒ escalate.** The system only triages types it has a playbook for.
