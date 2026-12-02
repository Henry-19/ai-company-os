let STATE = null;
let SELECTED_DEPT = "01-exec";
let ACTIVE_TAB = "charter";

const ALIAS_MAP = {
  "01-exec": "@exec", "02-product": "@product", "03-eng": "@eng", "04-qa-sec": "@qa-sec",
  "05-design": "@design", "06-mkt": "@mkt", "07-sales": "@sales", "08-legal": "@legal",
  "09-finance": "@finance", "10-hr-km": "@hr-km", "11-data": "@data", "12-it-ops": "@it-ops"
};

function showToast(msg) {
  const el = document.getElementById("toast");
  el.textContent = msg;
  el.classList.remove("hidden");
  clearTimeout(el._t);
  el._t = setTimeout(() => el.classList.add("hidden"), 2600);
}

async function fetchState() {
  const res = await fetch("/api/state");
  STATE = await res.json();
  renderAll();
}

function renderAll() {
  if (!STATE) return;
  const activeDepts = STATE.departments.filter((d) => d.enabled).length;
  const openTickets = STATE.tickets.filter((t) => t.status !== "DONE").length;
  const hitlCount = STATE.tickets.filter((t) => t.status === "NEEDS_HUMAN_APPROVAL" || t.status === "VETOED").length;

  document.getElementById("company-name").textContent = STATE.company.name;
  document.getElementById("company-mode").textContent = STATE.company.mode;
  document.getElementById("stat-depts").textContent = `${activeDepts} / ${STATE.departments.length}`;
  document.getElementById("stat-tickets").textContent = String(openTickets);
  document.getElementById("stat-hitl").textContent = String(hitlCount);
  document.getElementById("stat-budget").textContent = `$${STATE.company.allocated_cap_usd} / $${STATE.company.daily_budget_usd}`;

  renderDepartments();
  renderSelectedDepartment();
  renderTickets();
  renderAudit();
}

function renderDepartments() {
  const container = document.getElementById("dept-groups");
  container.innerHTML = "";
  const tiers = [
    { key: "core", label: "Tier 1 — Core" },
    { key: "growth", label: "Tier 2 — Growth & Media" },
    { key: "governance", label: "Tier 3 — Governance & Ops" }
  ];

  for (const tier of tiers) {
    const group = STATE.departments.filter((d) => d.tier === tier.key);
    const h = document.createElement("div");
    h.className = "tier-label";
    h.textContent = tier.label;
    container.appendChild(h);

    for (const d of group) {
      const btn = document.createElement("button");
      btn.className = `dept-item ${d.id === SELECTED_DEPT ? "selected" : ""} ${!d.enabled ? "paused" : ""}`;
      btn.innerHTML = `
        <div>
          <div class="dept-id">${d.id}</div>
          <div class="dept-name">${d.name}</div>
        </div>
        <span class="badge ${d.has_veto_authority ? "veto" : ""}">${d.autonomy_level}</span>
      `;
      btn.onclick = () => {
        SELECTED_DEPT = d.id;
        renderDepartments();
        renderSelectedDepartment();
      };
      container.appendChild(btn);
    }
  }
}

function renderSelectedDepartment() {
  const dept = STATE.departments.find((d) => d.id === SELECTED_DEPT) || STATE.departments[0];
  if (!dept) return;

  document.getElementById("active-dept-title").textContent = `${dept.id} — ${dept.name}`;
  document.getElementById("active-dept-autonomy").textContent = `Autonomy ${dept.autonomy_level}`;
  document.getElementById("active-dept-veto").classList.toggle("hidden", !dept.has_veto_authority);
  document.getElementById("active-dept-meta").textContent =
    `Model: ${dept.model_tier} • Cap: $${dept.daily_budget_cap_usd.toFixed(2)}/day • Skills: ${dept.mapped_skills.join(", ") || "none"}`;

  const toggle = document.getElementById("active-dept-toggle");
  toggle.checked = dept.enabled;
  document.getElementById("active-dept-toggle-label").textContent = dept.enabled ? "Active" : "Paused";
  document.getElementById("chat-alias").textContent = ALIAS_MAP[dept.id] || `@${dept.id}`;

  const viewer = document.getElementById("doc-viewer");
  viewer.textContent = ACTIVE_TAB === "legal" ? STATE.legalMatrix : (dept.docs[ACTIVE_TAB] || "Empty");

  document.getElementById("lesson-form").classList.toggle("hidden", ACTIVE_TAB !== "lessons");
}

function renderTickets() {
  const filter = document.getElementById("ticket-filter").value;
  const list = document.getElementById("ticket-list");
  list.innerHTML = "";

  const filtered = STATE.tickets.filter((t) => {
    if (filter === "HITL") return t.status === "NEEDS_HUMAN_APPROVAL" || t.status === "VETOED";
    if (filter === "OPEN") return t.status === "OPEN" || t.status === "IN_PROGRESS" || t.status === "BLOCKED";
    if (filter === "DONE") return t.status === "DONE";
    return true;
  });

  if (!filtered.length) {
    list.innerHTML = `<p class="muted">No tickets matching filter.</p>`;
    return;
  }

  for (const t of filtered) {
    const card = document.createElement("div");
    card.className = "ticket-card";
    const statusClass =
      t.status === "VETOED" ? "veto" :
      t.status === "NEEDS_HUMAN_APPROVAL" ? "hitl" :
      t.status === "DONE" ? "done" : "";

    card.innerHTML = `
      <div class="ticket-top">
        <span class="ticket-id">${t.ticket_id} • ${t.priority}</span>
        <span class="badge ${statusClass}">${t.status}</span>
      </div>
      <div class="ticket-title">${escapeHtml(t.title)}</div>
      <div class="ticket-route">${t.from_dept} &rarr; ${t.to_dept}</div>
      <div class="ticket-actions">
        ${t.status !== "DONE" ? `<button class="btn-xs approve" data-id="${t.ticket_id}" data-status="DONE">Approve / Done</button>` : ""}
        ${t.status !== "VETOED" && t.status !== "DONE" ? `<button class="btn-xs veto" data-id="${t.ticket_id}" data-status="VETOED">Veto</button>` : ""}
        ${t.status === "VETOED" ? `<button class="btn-xs" data-id="${t.ticket_id}" data-status="OPEN">Reopen</button>` : ""}
      </div>
    `;
    list.appendChild(card);
  }

  list.querySelectorAll("button[data-id]").forEach((btn) => {
    btn.onclick = async () => {
      await fetch("/api/tickets/update", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ticket_id: btn.dataset.id,
          status: btn.dataset.status,
          comment: `Status updated to ${btn.dataset.status} via Virtual Office Dashboard`
        })
      });
      showToast(`${btn.dataset.id} -> ${btn.dataset.status}`);
      fetchState();
    };
  });
}

function renderAudit() {
  const list = document.getElementById("audit-list");
  list.innerHTML = "";
  if (!STATE.audit.length) {
    list.innerHTML = `<p class="muted">No audit events yet.</p>`;
    return;
  }
  for (const a of STATE.audit.slice(0, 10)) {
    const div = document.createElement("div");
    div.className = "audit-item";
    const ts = (a.timestamp || "").slice(11, 19);
    div.textContent = `[${ts}] ${a.action || "event"} ${a.ticket_id || a.dept || ""} ${a.status || ""}`;
    list.appendChild(div);
  }
}

function escapeHtml(s) {
  return String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

// Event Listeners
document.getElementById("active-dept-toggle").addEventListener("change", async (e) => {
  await fetch("/api/departments/toggle", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ id: SELECTED_DEPT, enabled: e.target.checked })
  });
  showToast(`${SELECTED_DEPT} -> ${e.target.checked ? "ACTIVE" : "PAUSED"}`);
  fetchState();
});

document.getElementById("doc-tabs").addEventListener("click", (e) => {
  if (!e.target.matches(".tab")) return;
  document.querySelectorAll(".tab").forEach((t) => t.classList.remove("active"));
  e.target.classList.add("active");
  ACTIVE_TAB = e.target.dataset.tab;
  renderSelectedDepartment();
});

document.getElementById("ticket-filter").addEventListener("change", renderTickets);

document.getElementById("dispatch-form").addEventListener("submit", async (e) => {
  e.preventDefault();
  const title = document.getElementById("dispatch-title").value.trim();
  const description = document.getElementById("dispatch-desc").value.trim();
  const mode = document.getElementById("dispatch-mode").value;
  const priority = document.getElementById("dispatch-priority").value;
  if (!title) return;

  await fetch("/api/tickets", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      to_dept: SELECTED_DEPT,
      from_dept: "ceo",
      mode,
      priority,
      title,
      description,
      initial_message: `${ALIAS_MAP[SELECTED_DEPT]} ${mode} ${title}`
    })
  });
  document.getElementById("dispatch-title").value = "";
  document.getElementById("dispatch-desc").value = "";
  showToast(`Dispatched to ${SELECTED_DEPT}`);
  fetchState();
});

document.getElementById("copy-prompt-btn").addEventListener("click", async () => {
  const mode = document.getElementById("dispatch-mode").value;
  const title = document.getElementById("dispatch-title").value.trim() || "<your request>";
  const prompt = `${ALIAS_MAP[SELECTED_DEPT] || "@" + SELECTED_DEPT} ${mode} ${title}`;
  try {
    await navigator.clipboard.writeText(prompt);
    showToast(`Copied: ${prompt}`);
  } catch {
    showToast(prompt);
  }
});

document.getElementById("lesson-form").addEventListener("submit", async (e) => {
  e.preventDefault();
  await fetch("/api/learn", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      dept: SELECTED_DEPT,
      title: document.getElementById("lesson-title").value.trim(),
      root_cause: document.getElementById("lesson-root").value.trim(),
      prevention_rule: document.getElementById("lesson-rule").value.trim()
    })
  });
  e.target.reset();
  showToast(`Lesson logged to ${SELECTED_DEPT}/LESSONS.md`);
  fetchState();
});

fetchState();
