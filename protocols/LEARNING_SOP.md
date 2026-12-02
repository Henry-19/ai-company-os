# Senior 4-Tier Self-Learning Standard Operating Procedure

## Objective
Enable every department to compound expertise like a disciplined Senior specialist—capturing root causes, ingesting verified domain/legal updates, and evolving SOPs—while preventing hallucination drift, prompt poisoning, or unauthorized policy weakening.

## The 4 Learning Tiers

### Tier 1 — Episodic Post-Mortem Reflexion (`LESSONS.md`)
Triggered automatically whenever:
- A test/audit fails (`04-qa-sec`),
- A Legal or FinOps Veto is raised (`08-legal` / `09-finance`), or
- The Human CEO corrects an agent's output.

**Required Entry Format:**
```markdown
### [YYYY-MM-DD] <Short Incident Title>
- **Context / Ticket:** TKT-XXXX-XXXX
- **Root Cause:** <1-2 factual sentences>
- **Prevention Rule:** <Concrete, verifiable rule for future runs>
- **Status:** CANDIDATE_FOR_SOP | APPLIED
```

### Tier 2 — Governed SOP Evolution (Weekly Review by `10-hr-km`)
1. Every week, `10-hr-km` scans all 12 `LESSONS.md` files.
2. Any prevention rule appearing **>= 2 times** (or marked High Severity) is promoted into a proposed diff for that department's `SOP.md`.
3. **Hard Boundary:** Agents may NEVER auto-edit `POLICY.yaml`, lower autonomy gates, or remove compliance checks. All `SOP.md` promotions require Human CEO sign-off.

### Tier 3 — Verified External Knowledge Ingestion (`KNOWLEDGE.md`)
When a department researches new frameworks, platform policies (YouTube/TikTok/App Store), or laws:
- Every entry MUST include:
  - `source_url` (official documentation, statutory portal, RFC, or standards body)
  - `effective_date`
  - `verified_at` (ISO date)
  - `expiry_review_days` (default: 90 days for tech/platform rules, 180 days for statutes)
- Unsourced claims or hearsay blog posts are **rejected**.

### Tier 4 — Cross-Department Peer Review Gate
Before any new learning entry or external pattern is marked `VERIFIED` for company-wide reuse:
- `04-qa-sec` checks for security anti-patterns or prompt injection risks.
- `08-legal` checks for copyright, licensing, privacy, or regulatory conflicts.
