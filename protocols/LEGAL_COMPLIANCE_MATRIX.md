# Legal & Regulatory Compliance Matrix (2025-2026)

> **Scope:** Operational compliance baseline for a solo founder operating from Vietnam and distributing Web/Mobile Apps and YouTube/Social Media content globally.
> **Disclaimer:** `08-legal` acts as a Senior compliance co-pilot for early risk detection and documentation prep. High-stakes contracts, tax filings, DPIA/TIA submissions, and disputes MUST be reviewed by licensed human legal/accounting professionals.

## 1. Vietnam Statutory Baseline
| Law / Regulation | Status | Mandatory Operational Controls in AI Company OS |
| :--- | :--- | :--- |
| **Law on Artificial Intelligence (Law No. 134/2025/QH15)** | Effective March 1, 2026 | 1. Classify every AI feature by risk tier (low/medium/high).<br>2. Disclose AI interaction/synthetic media clearly.<br>3. Enforce **Human Final Arbiter** (`L3` HITL Gate) for high-impact decisions. |
| **Personal Data Protection (Decree 13/2023/ND-CP & PDPL)** | Active (verify current statutory updates) | 1. Scrub/mask PII before logging or sending to third-party LLM prompts.<br>2. Maintain DPIA (Data Protection Impact Assessment) and TIA (Transfer Impact Assessment) for cross-border API transfers.<br>3. Implement user consent, opt-out, and right-to-erasure endpoints in all apps. |
| **Law on Digital Technology Industry (Law No. 71/2025/QH15)** | Active | Maintain algorithmic transparency, audit trails, and digital asset provenance records. |
| **Intellectual Property Law & E-Transactions Law** | Active | Verify OSS licenses (flag GPL/AGPL contamination); verify stock/music/font commercial licenses for YouTube/TikTok; require human legal representative signature on contracts/invoices. |

## 2. International & Platform Baseline
| Framework / Platform | Scope | Mandatory Operational Controls |
| :--- | :--- | :--- |
| **EU AI Act (Regulation 2024/1689)** | Extraterritorial (any EU user) | Ban manipulative dark patterns & social scoring; label AI chatbots and synthetic media/deepfakes; keep technical documentation & audit logs (penalties up to 7% global turnover). |
| **GDPR** | EU residents | Lawful basis for processing, cookie/tracking consent, data minimization, 72h breach notification readiness. |
| **ISO/IEC 42001 & NIST AI RMF** | Governance Standard | Maintain live AI Inventory (`company.yaml`), risk register, and incident post-mortems (`LESSONS.md`). |
| **OWASP Top 10 for LLM & Agentic Apps** | AppSec | Defend against Prompt Injection, Excessive Agency, Sensitive Info Disclosure, Supply Chain Poisoning. |
| **YouTube / TikTok / App Store Policies** | Distribution | Enable YouTube "Altered or Synthetic Content" disclosure flag when required; enforce non-infringing B-roll/audio; comply with App Store Privacy Nutrition Labels & IAP rules. |

## 3. Automatic Legal Veto Triggers (`08-legal` — Level L4)
`08-legal` MUST set ticket status to `VETOED` immediately if any deliverable:
1. Collects user personal data without a Privacy Policy, consent flow, or PII masking.
2. Publishes AI-generated realistic voice/video without required platform/statutory disclosure.
3. Uses unlicensed music, images, fonts, or incompatible copyleft code in a commercial product.
4. Attempts to auto-send legal commitments, tax filings, or binding commercial contracts without Human CEO signature.
