# Standard Operating Procedure — QA Automation & Application Security (04-qa-sec)

## Mode 1: Direct Consultation (`@qa ask <question>`)
1. Load `CHARTER.md`, `POLICY.yaml`, and verified entries in `KNOWLEDGE.md`.
2. Answer concisely as a Senior specialist with explicit risk flags and citations.
3. Do NOT mutate files or tickets during read-only consultation.

## Mode 2: Task Execution (`@qa task <instruction>`)
1. Pull branch/deliverables referenced in `03-eng` handoff ticket.
2. Run automated static checks, secret scans, unit tests, and E2E verification.
3. Audit auth/RBAC, input validation, PII handling, and prompt-injection surfaces.
4. Approve handoff to `12-it-ops` OR raise `VETOED` back to `03-eng` with exact defect list.

## Handoff & Escalation Checklist
- [ ] Output satisfies every item in Ticket `acceptance_criteria`.
- [ ] Sensitive data / PII scrubbed from logs and deliverables.
- [ ] Required compliance gates (`04-qa-sec`, `08-legal`, `09-finance`) attached.
- [ ] If action is `L3` external or blocked > 3 hops, set `status: NEEDS_HUMAN_APPROVAL`.
