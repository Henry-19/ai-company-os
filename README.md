# AI Company OS (`ai-company-os`)

A production-grade, **12-department Autonomous AI Agent Company Operating System** designed for solo founders and engineering teams building **web apps, mobile apps, and YouTube/social media channels**.

Combines **Option A (Agent-Native Config-as-Code Skill)** and **Option B (Zero-Dependency Local Virtual Office Web Dashboard)** into one unified, Git-versioned workspace.

## Key Capabilities
- **12 Modular Departments (3 Tiers):** Toggle any department `active` or `paused` in `company.yaml` or directly from the Web Dashboard.
- **Direct-to-Department Chat (`@dept`):** Talk directly to `@exec`, `@product`, `@eng`, `@qa-sec`, `@design`, `@mkt`, `@sales`, `@legal`, `@finance`, `@hr-km`, `@data`, or `@it-ops` without losing shared company context.
- **Structured Handoff Bus (Zero Chat Loops):** Cross-department work moves through validated JSON tickets in `.company/board/tickets/` with hard hop limits (`max_handoff_hops: 3`).
- **HITL & Legal Veto Gates:** Built-in compliance matrix for **Vietnam Law on AI (134/2025/QH15)**, **Vietnam PDPL**, **EU AI Act (2024/1689)**, **ISO/IEC 42001**, and **OWASP Agentic Top 10**.
- **Senior 4-Tier Self-Learning:** Post-Mortem Reflexion -> Governed SOP PRs -> Verified External Ingestion -> Peer Security/Legal Review.
- **Zero-Dependency Virtual Office Dashboard:** Instant local UI (`node dashboard/server.mjs` -> `http://localhost:4173`) to inspect org structure, chat/dispatch tickets per department, approve HITL gates, and track FinOps budgets.

## Quick Start

### 1. Launch the Virtual Office Dashboard
```bash
node dashboard/server.mjs
```
Open `http://localhost:4173` in your browser.

### 2. Use the Company CLI
```bash
# List all 12 departments and status
node scripts/company-cli.mjs status

# Create a direct ticket to a department
node scripts/company-cli.mjs ticket create --to 03-eng --from ceo --title "Build auth API" --priority P1

# List active tickets on the Shared Blackboard
node scripts/company-cli.mjs ticket list

# Log a Senior Post-Mortem lesson
node scripts/company-cli.mjs learn --dept 03-eng --lesson "Always validate JWT expiry in middleware before DB queries"
```

### 3. Direct Chat Inside Your AI Agent (Antigravity)
- `@legal ask Does our YouTube AI voiceover require disclosure under Vietnam Law 134/2025/QH15 and YouTube policy?`
- `@eng task Design PostgreSQL schema for user subscriptions and hand off to @qa-sec for security review.`
- `@mkt task Plan a 30-day Shorts + Long-form launch campaign for our new web app.`

## Directory Layout
```text
ai-company-os/
├── SKILL.md                          # Antigravity Agent Skill entrypoint
├── company.yaml                      # Global company charter, budgets, department toggles
├── org-chart.yaml                    # Reporting lines, RACI, Veto authorities
├── protocols/                        # Direct Chat Router, Handoff Schema, Learning & Legal SOPs
├── departments/                      # 12 departments (01-exec .. 12-it-ops)
├── scripts/company-cli.mjs           # Zero-dependency Node CLI for blackboard operations
├── dashboard/                        # Local Virtual Office Web Dashboard (server.mjs + public/)
└── .company/                         # Live runtime state (tickets, decisions, audit logs)
```
