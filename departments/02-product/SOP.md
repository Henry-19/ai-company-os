# Standard Operating Procedure — Product Management & Business Analysis (02-product)

## Mode 1: Direct Consultation (`@product ask <question>`)
1. Load `CHARTER.md`, `POLICY.yaml`, and verified entries in `KNOWLEDGE.md`.
2. Answer concisely as a Senior specialist with explicit risk flags and citations.
3. Do NOT mutate files or tickets during read-only consultation.

## Mode 2: Task Execution (`@product task <instruction>`)
1. Validate problem statement, target persona, and solo-founder effort budget.
2. Draft PRD with explicit MVP Scope, Non-Goals, and Gherkin AC.
3. Tag `08-legal` if feature touches PII/payments/AI disclosure, and `09-finance` if paid APIs are needed.
4. Hand off approved spec to `05-design` (UI) and `03-eng` (implementation) via structured ticket.

## Handoff & Escalation Checklist
- [ ] Output satisfies every item in Ticket `acceptance_criteria`.
- [ ] Sensitive data / PII scrubbed from logs and deliverables.
- [ ] Required compliance gates (`04-qa-sec`, `08-legal`, `09-finance`) attached.
- [ ] If action is `L3` external or blocked > 3 hops, set `status: NEEDS_HUMAN_APPROVAL`.
