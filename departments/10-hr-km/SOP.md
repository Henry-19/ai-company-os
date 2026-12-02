# Standard Operating Procedure — Agent HR & Knowledge Management (10-hr-km)

## Mode 1: Direct Consultation (`@hr ask <question>`)
1. Load `CHARTER.md`, `POLICY.yaml`, and verified entries in `KNOWLEDGE.md`.
2. Answer concisely as a Senior specialist with explicit risk flags and citations.
3. Do NOT mutate files or tickets during read-only consultation.

## Mode 2: Task Execution (`@hr task <instruction>`)
1. Collect completed/vetoed tickets and CEO corrections from the past cycle.
2. Distill concrete prevention rules into target department's `LESSONS.md`.
3. Generate proposed `SOP.md` improvements and route to `04-qa-sec` + `08-legal` + Human CEO.
4. Prune obsolete instructions to keep every department context lean.

## Handoff & Escalation Checklist
- [ ] Output satisfies every item in Ticket `acceptance_criteria`.
- [ ] Sensitive data / PII scrubbed from logs and deliverables.
- [ ] Required compliance gates (`04-qa-sec`, `08-legal`, `09-finance`) attached.
- [ ] If action is `L3` external or blocked > 3 hops, set `status: NEEDS_HUMAN_APPROVAL`.
