#!/usr/bin/env node
/**
 * FirstPass — triage engine (live).
 *
 * Sends a contract + the playbook to Claude and prints the structured triage JSON.
 * This is the REAL engine. The offline demo bakes in example outputs of this exact
 * shape so it works with zero setup; this script regenerates them live.
 *
 * Usage:
 *   export ANTHROPIC_API_KEY=sk-ant-...
 *   node engine/review.mjs samples/02-order-form-amber.md
 *
 * No external dependencies — uses Node 18+ global fetch.
 */
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const __dir = dirname(fileURLToPath(import.meta.url));
const ROOT = join(__dir, "..");
const MODEL = process.env.FIRSTPASS_MODEL || "claude-sonnet-4-6";

const SYSTEM = `You are FirstPass, a first-pass contract triage assistant for a small in-house legal team. You are NOT a lawyer and do NOT approve anything. Compare the CONTRACT against the PLAYBOOK and return ONLY valid JSON matching the schema. Map every relevant clause to a playbook ID. Overall rating: green = all aligned (fast-track); amber = only low/medium deviations with a standard fallback redline; red = any high-severity deviation, any reject-position hit, a missing required clause, or confidence below high. Never output "approve". When unsure, escalate. Draft concrete redlines in the team's fallback language. Output ONLY the JSON object.`;

const SCHEMA_HINT = `Schema: {"contractType":string,"counterparty":string,"summary":string,"triage":{"rating":"green|amber|red","headline":string,"rationale":string},"keyTerms":[{"term":string,"value":string}],"clauseAnalysis":[{"clause":string,"playbookRef":string,"contractPosition":string,"playbookPosition":string,"status":"aligned|deviation|missing|escalate","severity":"none|low|medium|high","note":string,"suggestedRedline":string}],"reviewerMemo":string,"recommendedAction":string,"estimatedMinutesSaved":number,"confidence":"high|medium|low"}`;

async function main() {
  const key = process.env.ANTHROPIC_API_KEY;
  if (!key) {
    console.error("Set ANTHROPIC_API_KEY first. See README.md.");
    process.exit(1);
  }
  const contractPath = process.argv[2];
  if (!contractPath) {
    console.error("Usage: node engine/review.mjs <path-to-contract.md>");
    process.exit(1);
  }

  const playbook = readFileSync(join(ROOT, "playbook.md"), "utf8");
  const contract = readFileSync(contractPath, "utf8");

  const res = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: {
      "content-type": "application/json",
      "x-api-key": key,
      "anthropic-version": "2023-06-01",
    },
    body: JSON.stringify({
      model: MODEL,
      max_tokens: 4096,
      system: SYSTEM,
      messages: [
        {
          role: "user",
          content: `${SCHEMA_HINT}\n\n=== PLAYBOOK ===\n${playbook}\n\n=== CONTRACT ===\n${contract}\n\nReturn only the JSON triage object.`,
        },
      ],
    }),
  });

  if (!res.ok) {
    console.error(`API error ${res.status}: ${await res.text()}`);
    process.exit(1);
  }

  const data = await res.json();
  const text = (data.content || []).map((b) => b.text || "").join("");
  const json = text.slice(text.indexOf("{"), text.lastIndexOf("}") + 1);
  // Pretty-print, and fail loudly if the model drifted off-schema.
  console.log(JSON.stringify(JSON.parse(json), null, 2));
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
