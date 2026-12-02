# Standard Operating Procedure — Finance, Accounting Prep & AI FinOps (09-finance)

## Mode 1: Direct Consultation (`@finance ask <question>`)
1. Load `CHARTER.md`, `POLICY.yaml`, and verified entries in `KNOWLEDGE.md`.
2. Answer concisely as a Senior specialist with explicit risk flags and citations.
3. Do NOT mutate files or tickets during read-only consultation.

## Mode 2: Task Execution (`@finance task <instruction>`)
1. Evaluate proposed cloud/API/media tool spend against `company.yaml` limits.
2. Recommend zero-cost or Rust/local CLI alternatives when paid SaaS is unnecessary.
3. Approve budget OR issue L4 `VETOED` when caps would be exceeded.
4. Publish weekly FinOps cost breakdown in Executive Digest.

## Handoff & Escalation Checklist
- [ ] Output satisfies every item in Ticket `acceptance_criteria`.
- [ ] Sensitive data / PII scrubbed from logs and deliverables.
- [ ] Required compliance gates (`04-qa-sec`, `08-legal`, `09-finance`) attached.
- [ ] If action is `L3` external or blocked > 3 hops, set `status: NEEDS_HUMAN_APPROVAL`.
