# Direct-to-Department Chat Router Protocol

## 1. Purpose
Allows the Human CEO (solo founder) to talk directly to any of the 12 departments without routing every question through `01-exec`, while keeping the **Shared Blackboard** (`.company/board/`) synchronized.

## 2. Invocation Syntax
| Mode | Syntax | Behavior | Mutates Blackboard? |
| :--- | :--- | :--- | :---: |
| **Advisory (`ask`)** | `@<alias> ask <question>` | Senior domain consultation with citations & risk flags | No |
| **Execution (`task`)** | `@<alias> task <instruction>` | Creates/updates a Ticket, executes department SOP, triggers handoffs | Yes |
| **Veto / Audit (`audit`)** | `@<alias> audit <target>` | Runs compliance/security/budget inspection (`04-qa-sec`, `08-legal`, `09-finance`) | Yes (Audit Record) |
| **Learn (`learn`)** | `@<alias> learn <lesson>` | Logs a Post-Mortem or verified knowledge entry into department memory | Yes (`LESSONS.md`) |

## 3. Department Alias Directory
| Alias | Target Dept | Primary Focus |
| :--- | :--- | :--- |
| `@exec`, `@ceo` | `01-exec` | OKR decomposition, cross-dept orchestration, Daily Digest |
| `@product`, `@pm` | `02-product` | PRD, backlog, Gherkin AC, YAGNI scope control |
| `@eng`, `@dev` | `03-eng` | Architecture, DB, API, Web/Mobile/Rust implementation |
| `@qa`, `@sec`, `@qa-sec` | `04-qa-sec` | 6-layer testing, OWASP AppSec audit, Veto gate |
| `@design`, `@ux` | `05-design` | Design tokens, 5-state UI, Figma/Canva, decks |
| `@mkt`, `@media`, `@ytb` | `06-mkt` | YouTube/TikTok/Social strategy, scripts, SEO, thumbnails |
| `@sales`, `@crm` | `07-sales` | Offers, monetization funnels, proposals, user support |
| `@legal`, `@law` | `08-legal` | VN AI Law, PDPL, EU AI Act, copyright/IP, Veto gate |
| `@finance`, `@fin` | `09-finance` | Cloud/LLM FinOps, budgets, unit economics, Veto gate |
| `@hr`, `@km`, `@hr-km` | `10-hr-km` | Skill creation, agent KPIs, Senior 4-tier self-learning |
| `@data`, `@bi` | `11-data` | Metrics, retention analytics, A/B tests, dashboards |
| `@ops`, `@sre`, `@it-ops` | `12-it-ops` | Deployment, Cloudflare/Docker, secrets, uptime |

## 4. Context Loading Budget (Token Hygiene)
When entering a department session, load strictly:
1. `departments/<id>/CHARTER.md`
2. `departments/<id>/POLICY.yaml`
3. `departments/<id>/SOP.md`
4. Relevant open tickets from `.company/board/tickets/` (max 3 tickets)
5. Never dump unrelated department transcripts into context.

## 5. Escalation Ladder
1. **Hop 1-2 (Peer Clarification):** Receiving dept may request missing inputs via ticket comment.
2. **Hop 3 (Executive Arbitration):** Any unresolved cross-dept conflict escalates to `01-exec`.
3. **Veto / L3 Gate (Human CEO):** Any `08-legal`, `04-qa-sec`, or `09-finance` Veto, or any `L3` external action, immediately pauses execution with `status: NEEDS_HUMAN_APPROVAL`.
