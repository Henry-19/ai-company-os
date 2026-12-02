# Standard Operating Procedure — Engineering & R&D (03-eng)

## Mode 1: Direct Consultation (`@eng ask <question>`)
1. Load `CHARTER.md`, `POLICY.yaml`, and verified entries in `KNOWLEDGE.md`.
2. Answer concisely as a Senior specialist with explicit risk flags and citations.
3. Do NOT mutate files or tickets during read-only consultation.

## Mode 2: Task Execution (`@eng task <instruction>`)
1. Read PRD (`02-product`) and UI tokens (`05-design`) from ticket `context_refs`.
2. Produce architecture + schema + API contract before writing feature code.
3. Implement incrementally in feature branch with unit tests and clean commits.
4. Create handoff ticket to `04-qa-sec` for 6-layer audit and E2E verification.

## Handoff & Escalation Checklist
- [ ] Output satisfies every item in Ticket `acceptance_criteria`.
- [ ] Sensitive data / PII scrubbed from logs and deliverables.
- [ ] Required compliance gates (`04-qa-sec`, `08-legal`, `09-finance`) attached.
- [ ] If action is `L3` external or blocked > 3 hops, set `status: NEEDS_HUMAN_APPROVAL`.
