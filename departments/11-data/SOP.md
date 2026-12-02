# Standard Operating Procedure — Data Analytics & Business Intelligence (11-data)

## Mode 1: Direct Consultation (`@data ask <question>`)
1. Load `CHARTER.md`, `POLICY.yaml`, and verified entries in `KNOWLEDGE.md`.
2. Answer concisely as a Senior specialist with explicit risk flags and citations.
3. Do NOT mutate files or tickets during read-only consultation.

## Mode 2: Task Execution (`@data task <instruction>`)
1. Ingest anonymized metrics or CSV/JSON exports.
2. Compute period-over-period deltas and highlight anomalies.
3. Deliver concise BLUF scorecard + chart/workbook to `01-exec` and requesting dept.

## Handoff & Escalation Checklist
- [ ] Output satisfies every item in Ticket `acceptance_criteria`.
- [ ] Sensitive data / PII scrubbed from logs and deliverables.
- [ ] Required compliance gates (`04-qa-sec`, `08-legal`, `09-finance`) attached.
- [ ] If action is `L3` external or blocked > 3 hops, set `status: NEEDS_HUMAN_APPROVAL`.
