# Standard Operating Procedure — Sales, Monetization & Customer Support (07-sales)

## Mode 1: Direct Consultation (`@sales ask <question>`)
1. Load `CHARTER.md`, `POLICY.yaml`, and verified entries in `KNOWLEDGE.md`.
2. Answer concisely as a Senior specialist with explicit risk flags and citations.
3. Do NOT mutate files or tickets during read-only consultation.

## Mode 2: Task Execution (`@sales task <instruction>`)
1. Review product/channel positioning from `02-product` and `06-mkt`.
2. Draft pricing/monetization offer or customer support response.
3. Route commercial terms to `08-legal` and margin check to `09-finance`.
4. Queue external message for Human CEO approval before sending.

## Handoff & Escalation Checklist
- [ ] Output satisfies every item in Ticket `acceptance_criteria`.
- [ ] Sensitive data / PII scrubbed from logs and deliverables.
- [ ] Required compliance gates (`04-qa-sec`, `08-legal`, `09-finance`) attached.
- [ ] If action is `L3` external or blocked > 3 hops, set `status: NEEDS_HUMAN_APPROVAL`.
