# DURIOS 2027 — PROJECT DESIGN DNA (ZEN DESIGN OS V2)

- **PROJECT**: `DURIOS` (`minhlongs/torpedo` — Container Dossier & Field Intelligence OS)
- **DESIGN_DNA_VERSION**: `2.0.0`
- **CANONICAL_DESIGN_AUTHORITY**: `DURIOS_ADAPTIVE_ENTERPRISE_ZEN_V1.0` (`HYBRID_C_PLUS_B`, Stitch Asset `assets/142879cff2994795bc0cfc4658f61aae`)
- **SUPERSEDES**: Root legacy `DESIGN.md` (`Mekong Emerald Terminal` dark-only `#0B130E` / `Space Grotesk`) and root legacy `stitch.json` (`projectId: 4832488622931116638`). Do NOT use those legacy files for new designs.

---

## 1. Forensic Provenance Table (G1)
| Rule Domain | SOURCE_ARTIFACT | SOURCE_VERSION | SCREEN_ID | SOURCE_SHA256 | OBSERVED_VALUE | APPROVAL_STATUS | CONFIDENCE |
|---|---|---|---|---|---|---|---|
| Light Enterprise Palette & Shell | Stitch `E01` (`12950757259772741922`) | `Hybrid v1.0` | `6d7074562c634baeb9ff577197084d60` | `ef5d626d4a214ea4b8b8619b5354b73b3870ebd00cc4ea5498090e1b1e1c876c` | `#f8f9ff` canvas, `#eff4ff` sidebar (`260px`), `#14532d` primary, `#b2edcd` mint, `#3b495d` top strip | `APPROVED_INTERNAL_REFERENCE` | `HIGH` |
| Deployed FE Typography Stack | `durios-public.../partner-DPn0qttH.css` | `Partner Showcase` | `E01/E02 Live` | `VERIFIED_LIVE_2026-12-01` | `Be Vietnam Pro, Plus Jakarta Sans, sans-serif` for titles/body/KPIs/pills; `JetBrains Mono` for small IDs/codes only | `AUTHORIZED_DEPLOYED_REFERENCE` | `HIGH` |
| Governance Contradiction Closure | `DS03_DESIGN_GOVERNANCE_ADDENDUM.md` | `DS03` | `DS03-01..03` | `9ceccbfdf4a84c889858531b18a321947855055342ddd346046901d0a8250f3c` | Light-first canonical; fix `F01`/`F04` dark-on-dark H1; `Tolling >=40%` research-only | `FOUNDER_ACCEPTED` | `HIGH` |
| Marketing Visual Continuity | Stitch `M01–M12` (`2484036785543769407`) | `Marketing OS` | `fc29aacb27ee4ef09150bcccc60c4a4e` | `VERIFIED_STITCH_MCP` | Adaptive Enterprise Zen Light-first, Durian Jade/Forest Green, Zero emoji | `FOUNDER_APPROVED` | `HIGH` |

---

## 2. Brand & Typography Roles (G2)
- **Brand**: `DuriOS` + Material Symbols Outlined `eco` leaf icon (`#003b1b` / `#14532d`) + subtitle `OPERATING SYSTEM V1.0`. Zero emoji as primary icon system.
- **Primary Font**: `Be Vietnam Pro` (Google Fonts `400;500;600;700`), fallback `Plus Jakarta Sans, sans-serif`.
- **Technical Font**: `JetBrains Mono` (`400;500;600`), fallback `ui-monospace, monospace`.
- **Strict Typography Role Assignment (NEVER reverse)**:
  - **H1–H6, Body, Button labels, Nav labels, Filter pills, Large KPI Values (`0 / 7`, `0 VND`, `86.4%`, `14`), Financial totals**: **`Be Vietnam Pro`** (`font-sans`, `tabular-nums`, bold for KPI values `28px–40px`). **NEVER use `JetBrains Mono` merely because a value is numerical.**
  - **Small Technical Identifiers ONLY (`11px–13px`)**: Container IDs, `PUC/PHC` codes, `SC02_DISCOVERY`, `Mẫu 02`, `TRACK_A`, `FIELD_ADMIN`, SHA-256 prefixes, timestamps → **`JetBrains Mono`**.

---

## 3. Color & Surface Hierarchy (Dual Theme)
### Theme A — Zen Enterprise Light (`CANONICAL_APPROVED`)
- Canvas: `#F6F8F6` / `#F8F9FF` | Paper Card: `#FFFFFF` | Sidebar/Surface: `#ECF1ED` / `#EFF4FF`
- Primary Action: `#14532D` (`on-primary: #FFFFFF`) | Primary Container / Mint Highlight: `#B8F3D3` / `#B2EDCD` (`on-container: #002114`)
- Top Status Strip: `#3B495D` (`on-tertiary: #FFFFFF`) | Context Banner: `#253345`
- Warning: `#B45309` on `#FEF3C7` | Error: `#BA1A1A` on `#FFDAD6` | Pending: `#475569` on `#F1F5F9`

### Theme B — Zen Intelligence Dark (`PROPOSED_EXTENSION — PENDING_FOUNDER_APPROVAL`)
- Canvas: `#0D1411` | Surface/Sidebar: `#14201A` | Elevated Card: `#1C2A22` | Outline: `#304338`
- Primary: `#A7E8C1` | Primary Container: `#234D37` | On-Surface (High Contrast Headings): `#E8F2EB` | Muted: `#A2B5A8`
- **Rule**: Never CSS invert; dark chrome must unify Sidebar + Header + Canvas + Table + Inputs; zero dark-on-dark H1 headings.

---

## 4. Layout & Experience Layers (G3)
- **3-Tier Enterprise Header**:
  1. Thin dark slate strip (`24px`, `#3B495D`): `SYNTHETIC DATA — DESIGN CONCEPT — NOT A LIVE PRODUCT` + phase/node tag.
  2. White header (`56px`): Organization/Portal title + `(SYNTHETIC)` chip + mint role pill + search input + notification + user avatar.
  3. Optional rounded slate context banner (`#253345`): Phase / tenant isolation / governance lock status.
- **Page Header**: Breadcrumb + `28px` `Be Vietnam Pro` H1 + 1-line subtitle on left; right-aligned pill CTA cluster (outlined secondary + `#14532D` primary with single `+` icon).
- **4-KPI-Card Row**: Equal 4-column grid (`rounded-xl`, `bg-white`), uppercase small label + pastel rounded-square icon top-right, single-line large `Be Vietnam Pro` KPI value in center, left/right sub-metrics at bottom.
- **Enterprise Paper Table**: White `rounded-xl` sheet, `#EFF4FF` header bar, clean row dividers, right-aligned action pills, filter pills in table header/strip.
- **Experience Layers**:
  - `Marketing` (`2484036785543769407`, `M01–M12`): Public editorial Zen Light.
  - `Exporter OS` (`12950757259772741922`, `E01–E14`): 260px sidebar + 3-tier header + 4 KPI + Paper Table + Bento row.
  - `PHC Mobile` (`12950757259772741922`, `P01–P06`): 390px stepper, `>= 44x44px` touch targets, sticky bottom bar.
  - `Founder OS` (`6865437307892391182`, `F01–F08`): Internal governance concept only.
  - `Field Intelligence OS` (`2484036785543769407`, `DS06` — `PENDING_FOUNDER_APPROVAL`): Inherits Exporter OS operational shell, strictly mapped to deployed D1 schema (`authorized_users`, `field_interviews`, `daily_budget_logs`) with unbuilt features explicitly labeled `PROPOSED`.

---

## 5. Backend Semantic Contract (G8 — `durios-field-intake-db`)
| Capability / Control | Backend Contract | Status |
|---|---|---|
| Email Auth & Role (`FOUNDER_ADMIN`, `FIELD_ADMIN`, `FIELD_VIEWER`) | D1 `authorized_users`, `/api/login`, `/api/me` | `LIVE_VERIFIED` |
| Field Interview Intake (`M01–M08`, `rd_phase`, `track`, 0-PII guard) | D1 `field_interviews`, `POST /api/interviews` | `LIVE_VERIFIED` |
| Team Daily Budget (`<= 1.5M/day`, `<= 7.5M/5d`) | D1 `daily_budget_logs`, `POST /api/budget` | `LIVE_VERIFIED` |
| Auto Scorecard (`Entity_ID` dedupe, `4` states) | `GET /api/scorecard?phase=...` | `LIVE_VERIFIED` |
| Agent MVP Feed (Structured JSON) | `GET /api/agent-feed?phase=...` | `LIVE_VERIFIED` |
| Prospect Register / Daily Mission Planner / Review Queue / Offline M10 | No D1 table yet | `PROPOSED` |
| Commercial Paid Pilot / Escrow / Cloud Photo Upload / OCR | Explicitly prohibited under SC02 | `GATED` / `PROHIBITED` |
