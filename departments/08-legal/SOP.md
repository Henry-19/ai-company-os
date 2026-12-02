# Standard Operating Procedure — Legal, Compliance & AI Governance (08-legal)

## Mode 1: Direct Consultation (`@legal ask <question>`)
1. Load `CHARTER.md`, `POLICY.yaml`, and verified entries in `KNOWLEDGE.md`.
2. Answer concisely as a Senior specialist with explicit risk flags and citations.
3. Do NOT mutate files or tickets during read-only consultation.

## Mode 2: Task Execution (`@legal task <instruction>`)
1. Check incoming deliverable against `protocols/LEGAL_COMPLIANCE_MATRIX.md`.
2. Verify statutory/platform updates via official portals if knowledge entry is > 90 days old.
3. Issue `Compliance Sign-Off` OR set ticket to `VETOED` with mandatory remediation steps.
4. Flag contracts, tax filings, or DPIA submissions for licensed human attorney/accountant sign-off.

## Handoff & Escalation Checklist
- [ ] Output satisfies every item in Ticket `acceptance_criteria`.
- [ ] Sensitive data / PII scrubbed from logs and deliverables.
- [ ] Required compliance gates (`04-qa-sec`, `08-legal`, `09-finance`) attached.
- [ ] If action is `L3` external or blocked > 3 hops, set `status: NEEDS_HUMAN_APPROVAL`.
