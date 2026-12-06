# Initiative Exit Criteria Checklist

Verify before closing any multi-department initiative:

- [ ] All active department tickets in `.company/board/tickets/` are resolved or explicitly closed.
- [ ] Mandatory gates passed (`04-qa-sec` E2E/security and `08-legal` privacy/IP/disclosure checks).
- [ ] Any `L3` external action (deploy, public publish, financial spend, bulk outreach) has explicit Human CEO approval.
- [ ] Zero active `L4` Veto flags remain from `08-legal`, `04-qa-sec`, or `09-finance`.
- [ ] Token and infra spend stayed within `company.yaml` `daily_budget_usd` cap.
- [ ] Post-mortem lessons (if any) recorded in `departments/<dept>/LESSONS.md`.
