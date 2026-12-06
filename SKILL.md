---
name: ai-company-os
description: >-
  Coordinates work as a 12-department AI-agent company: routes tasks to virtual
  departments via ticket envelopes, enforces Human-in-the-Loop veto gates, and
  ships a local web dashboard. Use when operating multi-agent work through
  @<department> mentions or running a cross-department initiative.
---

# AI Company OS — 12-Department Autonomous Agent Organization

## 1. Purpose & Activation
Use this skill whenever the user wants to operate their work as a structured **AI Agent Company**—either by:
- Addressing a specific department directly (`@exec`, `@product`, `@eng`, `@qa-sec`, `@design`, `@mkt`, `@sales`, `@legal`, `@finance`, `@hr-km`, `@data`, `@it-ops`),
- Running a cross-department company initiative (e.g., launching a web/mobile app or YouTube/social series from idea to production & monetization),
- Auditing compliance/budget/quality via Veto gates (`@legal`, `@finance`, `@qa-sec`),
- Triggering a Senior Self-Learning cycle (Post-Mortem Reflexion, SOP upgrade PR, or regulatory knowledge sync), or
- Launching the local **Virtual Office Dashboard** (`node dashboard/server.mjs`).

## 2. Core Operating Laws (Non-Negotiable)
1. **No Free-Form Inter-Agent Chat Loops:** Departments NEVER exchange unstructured chat logs. All cross-department delegation MUST use a structured Ticket/Handoff Envelope (`protocols/HANDOFF_SCHEMA.json`) written to `.company/board/tickets/`.
2. **Direct-to-Department Access:** The Human CEO can address any department directly via `@<dept> ask <question>` (read-only advisory) or `@<dept> task <instruction>` (executes SOP and syncs result back to the Shared Blackboard).
3. **Human Final Arbiter (HITL Gate):** Per Vietnam Law on AI (No. 134/2025/QH15) and EU AI Act, any `L3` external action (production deploy, public publishing, financial commitment, legal filing, bulk outreach) requires explicit Human CEO approval (`status: NEEDS_HUMAN_APPROVAL`).
4. **Hard Veto Authority (`L4`):** `08-legal`, `04-qa-sec`, and `09-finance` hold non-overridable Veto power over legal violations, critical security/QA defects, and budget cap breaches. No agent—including `01-exec`—may bypass an active Veto.
5. **Governed Senior Self-Learning:** Agents may log post-mortem lessons (`LESSONS.md`) and draft SOP improvements, but **NEVER** self-modify `POLICY.yaml`, autonomy levels, or legal boundaries without Human CEO approval.
6. **3-Tier Model & Token FinOps:** Route triage/formatting to fast/cheap models, standard execution to balanced models, and architecture/security/legal arbitration to reasoning models. Enforce `max_handoff_hops <= 3` and daily budget caps.

## 3. Standard Execution Procedure

### Mode A: Direct Department Invocation (`@<dept> ask` or `@<dept> task`)
1. Resolve `<dept>` against `org-chart.yaml` (see `protocols/DIRECT_CHAT_ROUTER.md`). See `protocols/*` and `departments/*` (one level deep from this file).
2. Load ONLY:
   - `departments/<dept>/CHARTER.md`
   - `departments/<dept>/POLICY.yaml`
   - `departments/<dept>/SOP.md`
   - Active tickets targeting `<dept>` in `.company/board/tickets/`
3. Delegate to mapped specialist skills (e.g., `03-eng` -> `system-architect-finops`, `database-schema-architect`, `backend-contract-engineer`; `06-mkt` -> `social-video-pipeline`).
4. If `ask`: answer concisely in the department's Senior persona with citations; do not mutate state.
5. If `task`: execute within the department's Autonomy Level (`L0`–`L4`), write/update the ticket artifact in `.company/board/tickets/`, and trigger required compliance/QA sign-offs.

### Mode B: Multi-Department Company Initiative
1. Start at `01-exec` (Chief of Staff) to decompose the CEO's goal into an ordered Ticket Graph across relevant departments.
2. Enforce mandatory stage gates:
   - **Software/App Track:** `02-product` (PRD) -> `05-design` (UI/UX) -> `03-eng` (Build) -> `04-qa-sec` (Audit & E2E) + `08-legal` (Privacy/IP Check) -> `12-it-ops` (Deploy — HITL).
   - **YouTube/Social Track:** `06-mkt` (Trend -> Script -> Visual/Voice/Edit -> SEO) -> `08-legal` (Copyright/AI Disclosure Check) -> `09-finance` (Monetization/ROI) -> Human CEO Publish Approval.
3. Close every completed initiative with a brief Executive Digest and optional `10-hr-km` Post-Mortem reflection.

### Mode C: Senior Self-Learning & Legal Sync
Follow `protocols/LEARNING_SOP.md`:
1. Capture root cause + prevention rule in `departments/<dept>/LESSONS.md`.
2. Verify external docs/laws against trusted sources (`protocols/LEGAL_COMPLIANCE_MATRIX.md`) with `source_url`, `effective_date`, and `verified_at`.
3. Propose SOP diffs to Human CEO for approval before updating `SOP.md`.

### Mode D: Launch Local Virtual Office Dashboard
Run from the `ai-company-os` directory:
```powershell
node dashboard/server.mjs
```
Then open `http://localhost:4173` to inspect all 12 departments, toggle department status, chat/create tickets directly per department, review HITL approvals, and monitor FinOps budgets.

## 4. Reference Map
- Company config & toggles: `company.yaml`
- Org chart, RACI & Veto matrix: `org-chart.yaml`
- Direct chat routing: `protocols/DIRECT_CHAT_ROUTER.md`
- Ticket & handoff schema: `protocols/HANDOFF_SCHEMA.json`
- Senior 4-tier self-learning SOP: `protocols/LEARNING_SOP.md`
- Legal compliance matrix (VN + EU + Global): `protocols/LEGAL_COMPLIANCE_MATRIX.md`
- 12 Departments: `departments/01-exec/` through `departments/12-it-ops/`
- CLI helper: `scripts/company-cli.mjs`
- Local Web Dashboard: `dashboard/server.mjs`
- Exit Checklist: `checklists/initiative-exit-criteria.md`

## Common Rationalizations

| Excuse | Rebuttal |
| :--- | :--- |
| "It's a quick task, skip the ticket envelope." | Unstructured chat loops cause context drift. Write the ticket in `.company/board/tickets/`. |
| "CEO already implied approval, skip HITL." | `L3` external actions require explicit Human CEO approval without exception. |
| "`01-exec` can override the legal/QA veto." | `L4` vetoes from `08-legal`, `04-qa-sec`, and `09-finance` are non-overridable. |

## Red Flags

- Cross-department work happening without a ticket file in `.company/board/tickets/`.
- `L3` external deployment or publishing executed without `NEEDS_HUMAN_APPROVAL` sign-off.
- Agents editing `POLICY.yaml` or autonomy levels directly.

## Verification

- [ ] Verify every item in `checklists/initiative-exit-criteria.md` with ticket/log evidence.
