#!/usr/bin/env node
/**
 * Zero-dependency CLI for AI Company OS Shared Blackboard operations:
 *   node scripts/company-cli.mjs status
 *   node scripts/company-cli.mjs ticket list
 *   node scripts/company-cli.mjs ticket create --to 03-eng --from ceo --title "..." --priority P1
 *   node scripts/company-cli.mjs ticket update --id TKT-2026-0001 --status DONE [--comment "..."]
 *   node scripts/company-cli.mjs learn --dept 03-eng --title "..." --root "..." --rule "..."
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const DEPTS_DIR = path.join(ROOT, "departments");
const BOARD_DIR = path.join(ROOT, ".company", "board", "tickets");
const DECISIONS_DIR = path.join(ROOT, ".company", "decisions");
const AUDIT_LOG = path.join(ROOT, ".company", "audit.jsonl");

fs.mkdirSync(BOARD_DIR, { recursive: true });
fs.mkdirSync(DECISIONS_DIR, { recursive: true });

function parseArgs(argv) {
  const flags = {};
  const pos = [];
  for (let i = 0; i < argv.length; i++) {
    if (argv[i].startsWith("--")) {
      const key = argv[i].slice(2);
      const val = argv[i + 1] && !argv[i + 1].startsWith("--") ? argv[++i] : true;
      flags[key] = val;
    } else {
      pos.push(argv[i]);
    }
  }
  return { pos, flags };
}

function appendAudit(entry) {
  const line = JSON.stringify({ timestamp: new Date().toISOString(), ...entry });
  fs.appendFileSync(AUDIT_LOG, line + "\n", "utf8");
}

function listDepartments() {
  if (!fs.existsSync(DEPTS_DIR)) return [];
  return fs
    .readdirSync(DEPTS_DIR, { withFileTypes: true })
    .filter((d) => d.isDirectory())
    .map((d) => {
      const policyPath = path.join(DEPTS_DIR, d.name, "POLICY.yaml");
      const raw = fs.existsSync(policyPath) ? fs.readFileSync(policyPath, "utf8") : "";
      const getField = (k) => {
        const m = raw.match(new RegExp(`^${k}:\\s*"?([^"\\r\\n]+)"?`, "m"));
        return m ? m[1].trim() : "";
      };
      return {
        id: d.name,
        name: getField("name") || d.name,
        tier: getField("tier") || "core",
        enabled: getField("enabled") !== "false",
        autonomy: getField("autonomy_level") || "L1",
        veto: getField("has_veto_authority") === "true",
        cap: Number(getField("daily_budget_cap_usd") || 1)
      };
    })
    .sort((a, b) => a.id.localeCompare(b.id));
}

function listTickets() {
  if (!fs.existsSync(BOARD_DIR)) return [];
  return fs
    .readdirSync(BOARD_DIR)
    .filter((f) => f.endsWith(".json"))
    .map((f) => JSON.parse(fs.readFileSync(path.join(BOARD_DIR, f), "utf8")))
    .sort((a, b) => (b.updated_at || b.created_at).localeCompare(a.updated_at || a.created_at));
}

function nextTicketId() {
  const year = new Date().getFullYear();
  const existing = listTickets()
    .map((t) => Number((t.ticket_id || "").split("-")[2] || 0))
    .filter((n) => !Number.isNaN(n));
  const next = (existing.length ? Math.max(...existing) : 0) + 1;
  return `TKT-${year}-${String(next).padStart(4, "0")}`;
}

const { pos, flags } = parseArgs(process.argv.slice(2));
const [cmd, sub] = pos;

if (cmd === "status") {
  const depts = listDepartments();
  const tickets = listTickets();
  console.log(`\nAI Company OS — ${depts.length} Departments | ${tickets.length} Tickets\n`);
  console.log("ID          | Tier       | Status | Auto | Veto | Cap/day | Name");
  console.log("------------|------------|--------|------|------|---------|-----------------------------");
  for (const d of depts) {
    console.log(
      `${d.id.padEnd(11)} | ${d.tier.padEnd(10)} | ${(d.enabled ? "ACTIVE" : "PAUSED").padEnd(6)} | ${d.autonomy.padEnd(4)} | ${(d.veto ? "YES" : "no").padEnd(4)} | $${d.cap.toFixed(2).padEnd(6)} | ${d.name}`
    );
  }
  const pendingHitl = tickets.filter((t) => t.status === "NEEDS_HUMAN_APPROVAL" || t.status === "VETOED");
  console.log(`\nPending HITL / Veto Attention: ${pendingHitl.length}\n`);
} else if (cmd === "ticket" && sub === "list") {
  const tickets = listTickets();
  if (!tickets.length) {
    console.log("No tickets on Shared Blackboard.");
  } else {
    for (const t of tickets) {
      console.log(`[${t.ticket_id}] (${t.priority}) ${t.status} | ${t.from_dept} -> ${t.to_dept} | ${t.title}`);
    }
  }
} else if (cmd === "ticket" && sub === "create") {
  const to = flags.to || "01-exec";
  const from = flags.from || "ceo";
  const title = flags.title || "Untitled Task";
  const priority = flags.priority || "P1";
  const now = new Date().toISOString();
  const id = nextTicketId();
  const ticket = {
    ticket_id: id,
    title,
    description: flags.desc || "",
    from_dept: from,
    to_dept: to,
    priority,
    status: flags.status || "OPEN",
    autonomy_required: flags.autonomy || "L1",
    context_refs: flags.ref ? String(flags.ref).split(",") : [],
    acceptance_criteria: flags.ac ? String(flags.ac).split("|") : ["Deliverable verified against department SOP"],
    compliance_gates: flags.gates ? String(flags.gates).split(",") : ["08-legal"],
    budget_cap_usd: Number(flags.budget || 1.0),
    handoff_hops: 0,
    veto_reason: null,
    deliverables: [],
    comments: [],
    created_at: now,
    updated_at: now
  };
  fs.writeFileSync(path.join(BOARD_DIR, `${id}.json`), JSON.stringify(ticket, null, 2), "utf8");
  appendAudit({ action: "ticket_create", ticket_id: id, from, to, title });
  console.log(`Created ${id} -> ${to}: ${title}`);
} else if (cmd === "ticket" && sub === "update") {
  const id = flags.id;
  if (!id) throw new Error("Missing --id");
  const file = path.join(BOARD_DIR, `${id}.json`);
  if (!fs.existsSync(file)) throw new Error(`Ticket not found: ${id}`);
  const ticket = JSON.parse(fs.readFileSync(file, "utf8"));
  if (flags.status) ticket.status = flags.status;
  if (flags.veto) ticket.veto_reason = flags.veto;
  if (flags.comment) {
    ticket.comments.push({
      author: flags.author || "ceo",
      timestamp: new Date().toISOString(),
      message: flags.comment
    });
  }
  ticket.updated_at = new Date().toISOString();
  fs.writeFileSync(file, JSON.stringify(ticket, null, 2), "utf8");
  appendAudit({ action: "ticket_update", ticket_id: id, status: ticket.status });
  console.log(`Updated ${id} -> ${ticket.status}`);
} else if (cmd === "learn") {
  const dept = flags.dept || "10-hr-km";
  const lessonsPath = path.join(DEPTS_DIR, dept, "LESSONS.md");
  if (!fs.existsSync(lessonsPath)) throw new Error(`Department not found: ${dept}`);
  const date = new Date().toISOString().slice(0, 10);
  const entry = `\n### [${date}] ${flags.title || "Operational Lesson"}\n- **Context / Ticket:** ${flags.ticket || "N/A"}\n- **Root Cause:** ${flags.root || "Captured during execution"}\n- **Prevention Rule:** ${flags.rule || flags.lesson || "Enforce checklist before handoff"}\n- **Status:** CANDIDATE_FOR_SOP\n`;
  fs.appendFileSync(lessonsPath, entry, "utf8");
  appendAudit({ action: "lesson_logged", dept, title: flags.title || "Operational Lesson" });
  console.log(`Logged lesson to departments/${dept}/LESSONS.md`);
} else {
  console.log("Usage:");
  console.log("  node scripts/company-cli.mjs status");
  console.log("  node scripts/company-cli.mjs ticket list");
  console.log("  node scripts/company-cli.mjs ticket create --to 03-eng --from ceo --title \"...\"");
  console.log("  node scripts/company-cli.mjs ticket update --id TKT-2026-0001 --status DONE");
  console.log("  node scripts/company-cli.mjs learn --dept 03-eng --title \"...\" --rule \"...\"");
}
