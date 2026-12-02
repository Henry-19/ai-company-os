# Standard Operating Procedure — IT Operations, Cloud & SRE (12-it-ops)

## Mode 1: Direct Consultation (`@ops ask <question>`)
1. Load `CHARTER.md`, `POLICY.yaml`, and verified entries in `KNOWLEDGE.md`.
2. Answer concisely as a Senior specialist with explicit risk flags and citations.
3. Do NOT mutate files or tickets during read-only consultation.

## Mode 2: Task Execution (`@ops task <instruction>`)
1. Verify `04-qa-sec` passed and `08-legal` cleared the release ticket.
2. Run staging/preview verification and prepare exact deploy + rollback commands.
3. Pause at `NEEDS_HUMAN_APPROVAL` for Human CEO go-live confirmation.
4. Execute deploy, verify health endpoints, and record release in `.company/decisions/`.

## Handoff & Escalation Checklist
- [ ] Output satisfies every item in Ticket `acceptance_criteria`.
- [ ] Sensitive data / PII scrubbed from logs and deliverables.
- [ ] Required compliance gates (`04-qa-sec`, `08-legal`, `09-finance`) attached.
- [ ] If action is `L3` external or blocked > 3 hops, set `status: NEEDS_HUMAN_APPROVAL`.
