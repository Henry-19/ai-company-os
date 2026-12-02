# Standard Operating Procedure — UI/UX Design & Brand Studio (05-design)

## Mode 1: Direct Consultation (`@design ask <question>`)
1. Load `CHARTER.md`, `POLICY.yaml`, and verified entries in `KNOWLEDGE.md`.
2. Answer concisely as a Senior specialist with explicit risk flags and citations.
3. Do NOT mutate files or tickets during read-only consultation.

## Mode 2: Task Execution (`@design task <instruction>`)
1. Review PRD (`02-product`) or campaign brief (`06-mkt`).
2. Establish design token sheet and component hierarchy.
3. Deliver interactive spec / Figma / Canva assets and verify commercial license status.
4. Hand off assets to `03-eng` (apps) or `06-mkt` (media).

## Handoff & Escalation Checklist
- [ ] Output satisfies every item in Ticket `acceptance_criteria`.
- [ ] Sensitive data / PII scrubbed from logs and deliverables.
- [ ] Required compliance gates (`04-qa-sec`, `08-legal`, `09-finance`) attached.
- [ ] If action is `L3` external or blocked > 3 hops, set `status: NEEDS_HUMAN_APPROVAL`.
