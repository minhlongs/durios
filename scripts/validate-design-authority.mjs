#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";

export const EXPECTED_PROJECT = "DURIOS";
export const EXPECTED_DNA_VERSION = "2.0.0";
export const EXPECTED_STITCH_ASSET = "assets/142879cff2994795bc0cfc4658f61aae";

export function validateDesignAuthority(rootDir, opts = {}) {
  const govDir = path.join(rootDir, "docs", "design-governance");
  const requiredFiles = [
    "DESIGN_DNA.md",
    "APPROVAL_MANIFEST.json",
    "ROUTE_SCREEN_MAP.json",
    "DESIGN_DECISIONS.md",
    "VISUAL_REGRESSION_CONTRACT.md",
  ];
  for (const f of requiredFiles) {
    if (!fs.existsSync(path.join(govDir, f))) {
      return { status: "DESIGN_AUTHORITY_MISSING", reason: `Missing required governance file: docs/design-governance/${f}` };
    }
  }
  if (!fs.existsSync(path.join(rootDir, "CLAUDE.md")) || !fs.existsSync(path.join(rootDir, ".claude", "rules", "durios-design-dna.md"))) {
    return { status: "DESIGN_AUTHORITY_MISSING", reason: "Missing CLAUDE.md or .claude/rules/durios-design-dna.md" };
  }

  let manifest;
  let routeMap;
  try {
    manifest = JSON.parse(fs.readFileSync(path.join(govDir, "APPROVAL_MANIFEST.json"), "utf8"));
    routeMap = JSON.parse(fs.readFileSync(path.join(govDir, "ROUTE_SCREEN_MAP.json"), "utf8"));
  } catch (err) {
    return { status: "DESIGN_AUTHORITY_MISSING", reason: `Malformed JSON manifest: ${String(err)}` };
  }

  if (manifest.project !== EXPECTED_PROJECT || routeMap.project !== EXPECTED_PROJECT) {
    return { status: "DESIGN_AUTHORITY_CONFLICT", reason: `Wrong project identity: expected ${EXPECTED_PROJECT}, got ${manifest.project}` };
  }
  if (manifest.design_dna_version !== EXPECTED_DNA_VERSION || routeMap.design_dna_version !== EXPECTED_DNA_VERSION) {
    return { status: "DESIGN_AUTHORITY_STALE", reason: `Stale Design DNA version: expected ${EXPECTED_DNA_VERSION}, got ${manifest.design_dna_version}` };
  }
  if (manifest.canonical_design_system?.stitch_asset_id !== EXPECTED_STITCH_ASSET) {
    return { status: "DESIGN_AUTHORITY_CONFLICT", reason: `Wrong canonical Stitch asset: ${manifest.canonical_design_system?.stitch_asset_id}` };
  }
  if (manifest.canonical_design_system?.kpi_number_font !== "Be Vietnam Pro") {
    return { status: "DESIGN_AUTHORITY_CONFLICT", reason: `Invalid KPI font role: ${manifest.canonical_design_system?.kpi_number_font}` };
  }

  const routes = Array.isArray(routeMap.routes) ? routeMap.routes : [];
  const e01 = routes.find((r) => r.route === "/exporter/dashboard" && r.archetype_id === "E01");
  if (!e01 || e01.stitch_screen_id !== "6d7074562c634baeb9ff577197084d60" || e01.approval_status !== "APPROVED_REFERENCE") {
    return { status: "DESIGN_AUTHORITY_CONFLICT", reason: "Missing or unapproved E01 canonical route mapping" };
  }

  // Optional artifact hash verification (for external or pinned artifact files)
  if (opts.checkArtifactHashes) {
    for (const [filePath, expectedHash] of Object.entries(opts.checkArtifactHashes)) {
      if (!fs.existsSync(filePath)) {
        return { status: "DESIGN_AUTHORITY_MISSING", reason: `Artifact missing: ${filePath}` };
      }
      const actualHash = crypto.createHash("sha256").update(fs.readFileSync(filePath)).digest("hex");
      if (actualHash !== expectedHash) {
        return { status: "DESIGN_ARTIFACT_HASH_MISMATCH", reason: `Hash mismatch for ${filePath}: expected ${expectedHash}, got ${actualHash}` };
      }
    }
  }

  return { status: "DESIGN_AUTHORITY_PASS", project: manifest.project, version: manifest.design_dna_version, routes_verified: routes.length };
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const root = process.argv[2] || process.cwd();
  const res = validateDesignAuthority(root);
  console.log(JSON.stringify(res));
  process.exit(res.status === "DESIGN_AUTHORITY_PASS" ? 0 : 1);
}
