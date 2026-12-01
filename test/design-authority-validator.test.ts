import { describe, expect, test } from "bun:test";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
// @ts-ignore — ESM validator script
import { validateDesignAuthority } from "../scripts/validate-design-authority.mjs";

const REPO_ROOT = path.resolve(import.meta.dir, "..");

function copyGovernanceFixture(): string {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "durios-dna-test-"));
  fs.cpSync(path.join(REPO_ROOT, "docs", "design-governance"), path.join(tmp, "docs", "design-governance"), { recursive: true });
  fs.cpSync(path.join(REPO_ROOT, ".claude", "rules"), path.join(tmp, ".claude", "rules"), { recursive: true });
  fs.copyFileSync(path.join(REPO_ROOT, "CLAUDE.md"), path.join(tmp, "CLAUDE.md"));
  return tmp;
}

describe("Zen Design OS v2 — Design Authority Validator (G10 & G14)", () => {
  test("passes on canonical DuriOS repository", () => {
    const res = validateDesignAuthority(REPO_ROOT);
    expect(res.status).toBe("DESIGN_AUTHORITY_PASS");
    expect(res.project).toBe("DURIOS");
  });

  test("NEGATIVE 1: detects wrong project Design DNA", () => {
    const tmp = copyGovernanceFixture();
    const mf = path.join(tmp, "docs/design-governance/APPROVAL_MANIFEST.json");
    const data = JSON.parse(fs.readFileSync(mf, "utf8"));
    data.project = "SOPHIA";
    fs.writeFileSync(mf, JSON.stringify(data));
    expect(validateDesignAuthority(tmp).status).toBe("DESIGN_AUTHORITY_CONFLICT");
  });

  test("NEGATIVE 2: detects missing approval manifest", () => {
    const tmp = copyGovernanceFixture();
    fs.unlinkSync(path.join(tmp, "docs/design-governance/APPROVAL_MANIFEST.json"));
    expect(validateDesignAuthority(tmp).status).toBe("DESIGN_AUTHORITY_MISSING");
  });

  test("NEGATIVE 3: detects modified original artifact hash mismatch", () => {
    const tmp = copyGovernanceFixture();
    const fakePng = path.join(tmp, "E01_REFERENCE.png");
    fs.writeFileSync(fakePng, "tampered-bytes");
    const res = validateDesignAuthority(tmp, {
      checkArtifactHashes: { [fakePng]: "ef5d626d4a214ea4b8b8619b5354b73b3870ebd00cc4ea5498090e1b1e1c876c" },
    });
    expect(res.status).toBe("DESIGN_ARTIFACT_HASH_MISMATCH");
  });

  test("NEGATIVE 4: detects stale Design DNA version", () => {
    const tmp = copyGovernanceFixture();
    const mf = path.join(tmp, "docs/design-governance/APPROVAL_MANIFEST.json");
    const data = JSON.parse(fs.readFileSync(mf, "utf8"));
    data.design_dna_version = "1.0.0-stale";
    fs.writeFileSync(mf, JSON.stringify(data));
    expect(validateDesignAuthority(tmp).status).toBe("DESIGN_AUTHORITY_STALE");
  });

  test("NEGATIVE 5: detects incorrect route mapping / unapproved screen substitution", () => {
    const tmp = copyGovernanceFixture();
    const rm = path.join(tmp, "docs/design-governance/ROUTE_SCREEN_MAP.json");
    const data = JSON.parse(fs.readFileSync(rm, "utf8"));
    data.routes[0].stitch_screen_id = "unapproved-fake-screen-id";
    fs.writeFileSync(rm, JSON.stringify(data));
    expect(validateDesignAuthority(tmp).status).toBe("DESIGN_AUTHORITY_CONFLICT");
  });

  test("NEGATIVE 6: detects reversed KPI typography role (JetBrains Mono on large KPIs)", () => {
    const tmp = copyGovernanceFixture();
    const mf = path.join(tmp, "docs/design-governance/APPROVAL_MANIFEST.json");
    const data = JSON.parse(fs.readFileSync(mf, "utf8"));
    data.canonical_design_system.kpi_number_font = "JetBrains Mono";
    fs.writeFileSync(mf, JSON.stringify(data));
    expect(validateDesignAuthority(tmp).status).toBe("DESIGN_AUTHORITY_CONFLICT");
  });
});
