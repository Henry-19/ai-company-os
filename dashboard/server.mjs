#!/usr/bin/env node
/**
 * Zero-dependency Local Virtual Office Dashboard server for AI Company OS.
 * Reads/writes real workspace files: departments/*, .company/board/tickets/*, .company/audit.jsonl
 * Usage: node dashboard/server.mjs [--port 4173]
 */
import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const PUBLIC_DIR = path.join(__dirname, "public");
const DEPTS_DIR = path.join(ROOT, "departments");
const BOARD_DIR = path.join(ROOT, ".company", "board", "tickets");
const AUDIT_LOG = path.join(ROOT, ".company", "audit.jsonl");

fs.mkdirSync(BOARD_DIR, { recursive: true });

const portFlagIdx = process.argv.indexOf("--port");
const PORT = portFlagIdx !== -1 ? Number(process.argv[portFlagIdx + 1]) : Number(process.env.PORT || 4173);

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml"
};

function appendAudit(entry) {
  const line = JSON.stringify({ timestamp: new Date().toISOString(), ...entry });
  fs.appendFileSync(AUDIT_LOG, line + "\n", "utf8");
}

function readJsonBody(req) {
  return new Promise((resolve, reject) => {
    let data = "";
    req.on("data", (chunk) => {
      data += chunk;
      if (data.length > 1_000_000) {
        reject(new Error("Payload too large"));
        req.destroy();
      }
    });
    req.on("end", () => {
      try {
        resolve(data ? JSON.parse(data) : {});
      } catch (e) {
        reject(new Error("Invalid JSON body"));
      }
    });
  });
}

function parsePolicy(raw, fallbackId) {
  const get = (k) => {
    const m = raw.match(new RegExp(`^${k}:\\s*"?([^"\\r\\n]+)"?`, "m"));
    return m ? m[1].trim() : "";
  };
  const getList = (k) => {
    const m = raw.match(new RegExp(`^${k}:\\r?\\n((?:  - .*\\r?\\n?)*)`, "m"));
    if (!m) return [];
    return m[1]
      .split(/\r?\n/)
      .map((l) => l.replace(/^\s*-\s*"?/, "").replace(/"?\s*$/, ""))
      .filter(Boolean);
  };
  return {
    id: get("department_id") || fallbackId,
    name: get("name") || fallbackId,
    tier: get("tier") || "core",
    enabled: get("enabled") !== "false",
    autonomy_level: get("autonomy_level") || "L1",
    has_veto_authority: get("has_veto_authority") === "true",
    model_tier: get("model_tier") || "tier_2_balanced",
    daily_budget_cap_usd: Number(get("daily_budget_cap_usd") || 1),
    allowed_tools: getList("allowed_tools"),
    mapped_skills: getList("mapped_skills"),
    trusted_learning_sources: getList("trusted_learning_sources")
  };
}

function getDepartments() {
  if (!fs.existsSync(DEPTS_DIR)) return [];
  return fs
    .readdirSync(DEPTS_DIR, { withFileTypes: true })
    .filter((d) => d.isDirectory())
    .map((d) => {
      const dir = path.join(DEPTS_DIR, d.name);
      const readDoc = (f) => (fs.existsSync(path.join(dir, f)) ? fs.readFileSync(path.join(dir, f), "utf8") : "");
      const policyRaw = readDoc("POLICY.yaml");
      const meta = parsePolicy(policyRaw, d.name);
      return {
        ...meta,
        docs: {
          charter: readDoc("CHARTER.md"),
          policy: policyRaw,
          sop: readDoc("SOP.md"),
          knowledge: readDoc("KNOWLEDGE.md"),
          lessons: readDoc("LESSONS.md")
        }
      };
    })
    .sort((a, b) => a.id.localeCompare(b.id));
}

function getTickets() {
  if (!fs.existsSync(BOARD_DIR)) return [];
  return fs
    .readdirSync(BOARD_DIR)
    .filter((f) => f.endsWith(".json"))
    .map((f) => JSON.parse(fs.readFileSync(path.join(BOARD_DIR, f), "utf8")))
    .sort((a, b) => (b.updated_at || b.created_at).localeCompare(a.updated_at || a.created_at));
}

function getRecentAudit(limit = 25) {
  if (!fs.existsSync(AUDIT_LOG)) return [];
  const lines = fs.readFileSync(AUDIT_LOG, "utf8").trim().split(/\r?\n/).filter(Boolean);
  return lines.slice(-limit).reverse().map((l) => {
    try { return JSON.parse(l); } catch { return { raw: l }; }
  });
}

function nextTicketId() {
  const year = new Date().getFullYear();
  const nums = getTickets()
    .map((t) => Number((t.ticket_id || "").split("-")[2] || 0))
    .filter((n) => !Number.isNaN(n));
  return `TKT-${year}-${String((nums.length ? Math.max(...nums) : 0) + 1).padStart(4, "0")}`;
}

function sendJson(res, status, obj) {
  res.writeHead(status, { "Content-Type": "application/json; charset=utf-8" });
  res.end(JSON.stringify(obj));
}

const server = http.createServer(async (req, res) => {
  try {
    const url = new URL(req.url, `http://localhost:${PORT}`);
    const pathname = url.pathname;

    if (req.method === "GET" && pathname === "/api/state") {
      const departments = getDepartments();
      const tickets = getTickets();
      const audit = getRecentAudit(20);
      const totalDailyCap = departments.filter((d) => d.enabled).reduce((s, d) => s + d.daily_budget_cap_usd, 0);
      const legalMatrix = fs.existsSync(path.join(ROOT, "protocols", "LEGAL_COMPLIANCE_MATRIX.md"))
        ? fs.readFileSync(path.join(ROOT, "protocols", "LEGAL_COMPLIANCE_MATRIX.md"), "utf8")
        : "";
      const companyYaml = fs.existsSync(path.join(ROOT, "company.yaml"))
        ? fs.readFileSync(path.join(ROOT, "company.yaml"), "utf8")
        : "";
      const nameMatch = companyYaml.match(/^\s*name:\s*["']?([^"'\r\n]+)["']?/m);
      const budgetMatch = companyYaml.match(/^\s*daily_budget_usd:\s*([0-9.]+)/m);
      return sendJson(res, 200, {
        company: {
          name: nameMatch ? nameMatch[1].trim() : "Solo Founder AI Studio",
          mode: "Web + Mobile App + YouTube/Social",
          daily_budget_usd: budgetMatch ? Number(budgetMatch[1]) : 15.0,
          allocated_cap_usd: Number(totalDailyCap.toFixed(2))
        },
        departments,
        tickets,
        audit,
        legalMatrix
      });
    }

    if (req.method === "POST" && pathname === "/api/departments/toggle") {
      const { id, enabled } = await readJsonBody(req);
      const safeId = path.basename(String(id || ""));
      const policyPath = path.join(DEPTS_DIR, safeId, "POLICY.yaml");
      if (!fs.existsSync(policyPath)) return sendJson(res, 404, { error: "Department not found" });
      let raw = fs.readFileSync(policyPath, "utf8");
      raw = raw.replace(/^enabled:\s*(true|false)/m, `enabled: ${Boolean(enabled)}`);
      fs.writeFileSync(policyPath, raw, "utf8");
      appendAudit({ action: "dept_toggle", dept: safeId, enabled: Boolean(enabled) });
      return sendJson(res, 200, { ok: true, id: safeId, enabled: Boolean(enabled) });
    }

    if (req.method === "POST" && pathname === "/api/tickets") {
      const body = await readJsonBody(req);
      const id = nextTicketId();
      const now = new Date().toISOString();
      const ticket = {
        ticket_id: id,
        title: String(body.title || "Direct CEO Task").slice(0, 140),
        description: String(body.description || ""),
        from_dept: body.from_dept || "ceo",
        to_dept: body.to_dept || "01-exec",
        priority: body.priority || "P1",
        status: body.mode === "ask" ? "OPEN" : (body.status || "OPEN"),
        autonomy_required: body.autonomy_required || "L1",
        context_refs: Array.isArray(body.context_refs) ? body.context_refs : [],
        acceptance_criteria:
          Array.isArray(body.acceptance_criteria) && body.acceptance_criteria.length
            ? body.acceptance_criteria
            : ["Deliverable verified against department SOP"],
        compliance_gates: Array.isArray(body.compliance_gates) ? body.compliance_gates : ["08-legal"],
        budget_cap_usd: Number(body.budget_cap_usd || 1.0),
        handoff_hops: 0,
        veto_reason: null,
        deliverables: [],
        comments: body.initial_message
          ? [{ author: "ceo", timestamp: now, message: String(body.initial_message) }]
          : [],
        created_at: now,
        updated_at: now
      };
      fs.writeFileSync(path.join(BOARD_DIR, `${id}.json`), JSON.stringify(ticket, null, 2), "utf8");
      appendAudit({ action: "ticket_create", ticket_id: id, to: ticket.to_dept, title: ticket.title });
      return sendJson(res, 201, { ok: true, ticket });
    }

    if (req.method === "POST" && pathname === "/api/tickets/update") {
      const { ticket_id, status, comment, author, veto_reason } = await readJsonBody(req);
      const safeId = path.basename(String(ticket_id || ""));
      const file = path.join(BOARD_DIR, `${safeId}.json`);
      if (!fs.existsSync(file)) return sendJson(res, 404, { error: "Ticket not found" });
      const ticket = JSON.parse(fs.readFileSync(file, "utf8"));
      if (status) ticket.status = status;
      if (veto_reason !== undefined) ticket.veto_reason = veto_reason;
      if (comment) {
        ticket.comments.push({
          author: author || "ceo",
          timestamp: new Date().toISOString(),
          message: String(comment)
        });
      }
      ticket.updated_at = new Date().toISOString();
      fs.writeFileSync(file, JSON.stringify(ticket, null, 2), "utf8");
      appendAudit({ action: "ticket_update", ticket_id: safeId, status: ticket.status });
      return sendJson(res, 200, { ok: true, ticket });
    }

    if (req.method === "POST" && pathname === "/api/learn") {
      const { dept, title, root_cause, prevention_rule, ticket_id } = await readJsonBody(req);
      const safeDept = path.basename(String(dept || ""));
      const lessonsPath = path.join(DEPTS_DIR, safeDept, "LESSONS.md");
      if (!fs.existsSync(lessonsPath)) return sendJson(res, 404, { error: "Department not found" });
      const date = new Date().toISOString().slice(0, 10);
      const entry = `\n### [${date}] ${title || "Senior Lesson"}\n- **Context / Ticket:** ${ticket_id || "Direct"}\n- **Root Cause:** ${root_cause || "Recorded via Virtual Office"}\n- **Prevention Rule:** ${prevention_rule || "Follow updated checklist"}\n- **Status:** CANDIDATE_FOR_SOP\n`;
      fs.appendFileSync(lessonsPath, entry, "utf8");
      appendAudit({ action: "lesson_logged", dept: safeDept, title: title || "Senior Lesson" });
      return sendJson(res, 201, { ok: true });
    }

    // Static assets
    let filePath = path.join(PUBLIC_DIR, pathname === "/" ? "index.html" : pathname);
    if (!filePath.startsWith(PUBLIC_DIR) || !fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
      filePath = path.join(PUBLIC_DIR, "index.html");
    }
    const ext = path.extname(filePath);
    res.writeHead(200, { "Content-Type": MIME[ext] || "application/octet-stream" });
    fs.createReadStream(filePath).pipe(res);
  } catch (err) {
    sendJson(res, 500, { error: err.message || "Internal Server Error" });
  }
});

server.listen(PORT, "127.0.0.1", () => {
  console.log(`[ai-company-os] Virtual Office Dashboard running at http://localhost:${PORT}`);
});
