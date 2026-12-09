#!/usr/bin/env node
/**
 * Fails if street address, license, or BHHS brokerage brand appear in
 * visible JSX/TSX body outside the site footer.
 *
 * Allowed: Footer.tsx, JSON-LD/schema string fields, metadata keywords,
 * href encodeURIComponent destinations, comments.
 */
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative } from "node:path";

const ROOT = process.cwd();
const ALLOW_FILES = new Set([
  "components/layouts/Footer.tsx",
  "lib/site-config.ts",
  "lib/gbp-schema.ts",
  "lib/schema.ts",
  "lib/maps.ts",
  "lib/domain-config.ts",
  "lib/seo/linking-strategy.ts",
  "lib/image-credits.ts",
  "lib/hero-images.ts",
  "lib/claude/prompt-templates.ts",
  // Citation kit intentionally repeats exact NAP for directory partners
  "app/resources/page.tsx",
]);

const PATTERNS = [
  {
    name: "street-address",
    re: /Suite A,\s*2721 Bonaparte|2721 Bonaparte Ln/i,
  },
  { name: "license", re: /S\.0197614\.LLC/ },
  { name: "bhhs-brand", re: /Berkshire Hathaway HomeServices/i },
  // Interpolation leaks (visible body renders of NAP fields)
  // JSX / template interpolation of street fields (not schema object props)
  {
    name: "address-interpolation",
    re: /\{(?:officeInfo|businessInfo)\.address\.(?:full|street|streetAddress)\}/,
  },
];

function walk(dir, out = []) {
  for (const name of readdirSync(dir)) {
    if (name === "node_modules" || name === ".next" || name === "dist")
      continue;
    const p = join(dir, name);
    const st = statSync(p);
    if (st.isDirectory()) walk(p, out);
    else if (/\.(tsx|jsx)$/.test(name)) out.push(p);
  }
  return out;
}

function stripAllowedContexts(source) {
  let s = source;
  // Remove import lines
  s = s.replace(/^import[\s\S]*?;$/gm, "");
  // Remove metadata / schema / keywords object blocks heuristically
  s = s.replace(/export const metadata[\s\S]*?\};/g, "");
  s = s.replace(/const \w*[Ss]chema\w*\s*=\s*\{[\s\S]*?\};/g, "");
  s = s.replace(/keywords:\s*\[[\s\S]*?\],/g, "");
  // encodeURIComponent destinations keep address for maps links
  s = s.replace(/encodeURIComponent\([^)]*\)/g, "");
  // JSON-LD script payloads
  s = s.replace(
    /dangerouslySetInnerHTML=\{\{[\s\S]*?\}\}/g,
    "dangerouslySetInnerHTML={{}}",
  );
  return s;
}

const files = walk(join(ROOT, "app")).concat(walk(join(ROOT, "components")));
const violations = [];

for (const abs of files) {
  const rel = relative(ROOT, abs).replace(/\\/g, "/");
  if (ALLOW_FILES.has(rel)) continue;
  // Dedicated brokerage explainer page may name BHHS in schema only — body already cleaned
  const raw = readFileSync(abs, "utf8");
  const visible = stripAllowedContexts(raw);
  for (const { name, re } of PATTERNS) {
    if (re.test(visible)) {
      // why-berkshire Organization schema still names BHHS — strip schema already; if still hits, flag
      violations.push(`${rel}: ${name}`);
    }
  }
}

// Display copy in lib that is rendered into pages (not GBP-paste helpers)
const GBP_DISPLAY = join(ROOT, "lib/gbp-schema.ts");
if (existsSync(GBP_DISPLAY)) {
  const gbp = readFileSync(GBP_DISPLAY, "utf8");
  const whereMatch = gbp.match(/whereWeServe:\s*`([\s\S]*?)`/);
  if (
    whereMatch &&
    /2721 Bonaparte|S\.0197614|Berkshire Hathaway HomeServices/i.test(
      whereMatch[1],
    )
  ) {
    violations.push(
      "lib/gbp-schema.ts: whereWeServe display string still contains NAP/BHHS (use whereWeServeGbpPaste for GBP paste)",
    );
  }
}

if (violations.length) {
  console.error("Footer-only NAP/BHHS check failed:\n");
  for (const v of violations) console.error(`  - ${v}`);
  console.error(
    "\nStreet address, license, and Berkshire Hathaway HomeServices must appear only in components/layouts/Footer.tsx (visible UI).",
  );
  process.exit(1);
}

console.log(
  "Footer-only NAP/BHHS check passed (%d tsx files scanned).",
  files.length,
);
