# DuriOS Repository Bootstrap (`CLAUDE.md`)

## Mandatory Zen Design OS v2 Inheritance
Before any UI, frontend, or Google Stitch task, you **MUST** load and follow:
- `docs/design-governance/DESIGN_DNA.md`
- `docs/design-governance/APPROVAL_MANIFEST.json`
- `docs/design-governance/ROUTE_SCREEN_MAP.json`
- `docs/design-governance/DESIGN_DECISIONS.md`
- `.claude/rules/durios-design-dna.md`

Run `node scripts/validate-design-authority.mjs` and verify `DESIGN_AUTHORITY_PASS` before proceeding.

**Legacy Conflict Notice**: Root `DESIGN.md` (`Mekong Emerald Terminal`) and `stitch.json` (`4832488622931116638`) are **SUPERSEDED** by `DURIOS_ADAPTIVE_ENTERPRISE_ZEN_V1.0` (`assets/142879cff2994795bc0cfc4658f61aae`). Do not use legacy dark-only tokens or `Space Grotesk` for new DuriOS screens.

## Engineering & Governance
Follow `AGENTS.md` for repository structure, Bun TypeScript commands (`bun run typecheck`, `bun test`), and Stage Zero safety boundaries.
