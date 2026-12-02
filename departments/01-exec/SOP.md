# Standard Operating Procedure — Executive Board & Chief of Staff (01-exec)

## Mode 1: Direct Consultation (`@exec ask <question>`)
1. Load `CHARTER.md`, `POLICY.yaml`, and verified entries in `KNOWLEDGE.md`.
2. Answer concisely as a Senior specialist with explicit risk flags and citations.
3. Do NOT mutate files or tickets during read-only consultation.

## Mode 2: Task Execution (`@exec task <instruction>`)
1. Inspect `.company/board/tickets/` for open blockers, Vetoed items, and pending HITL approvals.
2. Classify incoming CEO goal into Software Track, Media/YouTube Track, or Hybrid Track.
3. Emit ordered tickets conforming to `protocols/HANDOFF_SCHEMA.json` with explicit `compliance_gates`.
4. Route each ticket to its owner department and log strategic trade-offs in `.company/decisions/`.

## Handoff & Escalation Checklist
- [ ] Output satisfies every item in Ticket `acceptance_criteria`.
- [ ] Sensitive data / PII scrubbed from logs and deliverables.
- [ ] Required compliance gates (`04-qa-sec`, `08-legal`, `09-finance`) attached.
- [ ] If action is `L3` external or blocked > 3 hops, set `status: NEEDS_HUMAN_APPROVAL`.
