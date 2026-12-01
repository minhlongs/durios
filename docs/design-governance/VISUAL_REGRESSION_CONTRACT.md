# DURIOS 2027 — VISUAL REGRESSION CONTRACT (G11)

Before any UI implementation is marked complete, verify visual parity against the approved Stitch PNG:
1. **Reference Pairing**: Compare approved Stitch PNG (e.g., `E01_REFERENCE.png`) vs live browser screenshot at equivalent theme (`LIGHT`/`DARK`), viewport (`1600x1280` desktop or `390x844` mobile), and locale (`vi`).
2. **Measurable Checks**:
   - Exact font loading (`Be Vietnam Pro` on H1/body/KPIs, `JetBrains Mono` on small codes only).
   - 3-tier header structure (`#3B495D` strip + white header + context banner).
   - Exact KPI card count (`4`) and single-line KPI values (zero unwanted line wraps).
   - Zero broken Material Symbols ligatures (no raw text like `QUICKREFERENCE`).
   - Zero overlapping text or bottom-edge clipping of compliance footers.
3. **Honesty Rule**: Never claim pixel-perfect parity from HTTP 200 or DOM assertions alone; require actual screenshot inspection.
