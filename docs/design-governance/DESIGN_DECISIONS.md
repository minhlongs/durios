# DURIOS 2027 — DESIGN DECISIONS & ANTI-PATTERNS MEMORY (G12)

## Permanent Design Decisions
| DECISION_ID | PROJECT | SOURCE_EVIDENCE | REJECTED_BEHAVIOR | REQUIRED_BEHAVIOR | SCOPE | APPROVAL_STATUS |
|---|---|---|---|---|---|---|
| `DD-01` | `DURIOS` | Founder Rejection 2026-12-01 (Image #3 vs #4) | Using legacy root `DESIGN.md` (`Mekong Emerald Terminal` dark `#0B130E` / `Space Grotesk`) for new dashboards | Inherit `DURIOS_ADAPTIVE_ENTERPRISE_ZEN_V1.0` (`assets/142879cff2994795bc0cfc4658f61aae`) Light-first Enterprise Paper (`#F8F9FF` / `#FFFFFF` / `#14532D`) | All DuriOS web/mobile UI | `FOUNDER_APPROVED` |
| `DD-02` | `DURIOS` | Founder Rejection 2026-12-01 (Image #12 vs #13) + `partner-DPn0qttH.css` | Rendering large KPI values (`0 / 7`, `0 VND`) and filter pills in `JetBrains Mono` | Use `Be Vietnam Pro, Plus Jakarta Sans, sans-serif` (`tabular-nums`) for all headings, body, pills, and large KPI values; reserve `JetBrains Mono` strictly for small technical codes/IDs | All DuriOS dashboards | `FOUNDER_APPROVED` |
| `DD-03` | `DURIOS` | Founder Rejection 2026-12-01 (DS06.RESET V2) | Creating new disconnected Stitch projects or mutating approved `M01–M12` | Continue DS06 directly inside existing Stitch project `2484036785543769407` without touching `M01–M12` | DS06 Field Intelligence OS | `FOUNDER_APPROVED` |
| `DD-04` | `DURIOS` | Founder Rejection 2026-12-01 (Image #8 & #11) | Hallucinating AgriTech terms (`Canopy Optimization`, `Genomics`, `Soil Analytics`, `Escrow`, `GACC Rule 248`, `PGP`) or accepting unstyled Stitch HTML | Inspect actual Stitch HTML & PNG after generation; reject any screen with stale shell contamination, broken icon ligatures (`QUICKREFERENCE`), or unverified domain claims | All Stitch generations | `FOUNDER_APPROVED` |
| `DD-05` | `DURIOS` | Founder `/ak-fix` 2026-12-01 (D1 DB cross-check) | Drawing unbuilt features as if live without checking deployed D1 schema | Cross-check deployed D1 (`authorized_users`, `field_interviews`, `daily_budget_logs`) and `/api/agent-feed`; label unbuilt modules `PROPOSED` | Field Intelligence OS | `FOUNDER_APPROVED` |

## Anti-Patterns (STRICTLY PROHIBITED)
1. Never handcraft generic HTML/Tailwind/React dashboards to bypass Google Stitch visual acceptance.
2. Never use `JetBrains Mono` for large KPI numbers merely because they are numerical.
3. Never use emoji as the primary icon system (use Material Symbols Outlined).
4. Never declare a timed-out Stitch MCP call successful without verifying the screen via `list_screens` + downloading and inspecting the actual PNG.
5. Never show `0%` Mass Balance refusal when 0 responses exist (must display `Chưa có dữ liệu` / `PENDING`).
6. Never conflate `<5` contacts (`BLOCKED` threshold) with `7` unique eligible contacts (`VALIDATED` minimum target).
