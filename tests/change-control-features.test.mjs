import assert from "node:assert/strict";
import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test, { after } from "node:test";
import ts from "typescript";

const require = createRequire(import.meta.url);
const compiledDir = mkdtempSync(join(tmpdir(), "lr-cc-tests-"));
writeFileSync(join(compiledDir, "package.json"), JSON.stringify({ type: "commonjs" }));

function compileLibModule(sourcePath, outName) {
  const source = readFileSync(sourcePath, "utf8");
  const transpiled = ts.transpileModule(source, {
    compilerOptions: {
      module: ts.ModuleKind.CommonJS,
      target: ts.ScriptTarget.ES2022,
      esModuleInterop: true,
    },
  });
  const outPath = join(compiledDir, outName);
  writeFileSync(outPath, transpiled.outputText, "utf8");
  return outPath;
}

const lawyersModulePath = compileLibModule("src/lib/lawyers.ts", "lawyers.js");
const enquiriesModulePath = compileLibModule("src/lib/enquiries.ts", "enquiries.js");

const { filterLawyers, PRACTICE_AREAS, SAMPLE_LAWYERS } = require(lawyersModulePath);
const { buildEnquiryReference, validateEnquiryInput } = require(enquiriesModulePath);

after(() => {
  rmSync(compiledDir, { recursive: true, force: true });
});

test("CR-001: filterLawyers filters by practice area, sub-city, and search query", () => {
  assert.equal(filterLawyers({}).length, SAMPLE_LAWYERS.length);

  const familyOnly = filterLawyers({ practiceArea: "Family Law" });
  assert.equal(familyOnly.length, 1);
  assert.equal(familyOnly[0].practiceArea, "Family Law");

  const boleLawyers = filterLawyers({ location: "Bole" });
  assert.equal(boleLawyers.length, 2);
  assert.ok(boleLawyers.every((entry) => entry.location.includes("Bole")));

  const afaanOromo = filterLawyers({ query: "afaan oromo" });
  assert.equal(afaanOromo.length, 1);
  assert.equal(afaanOromo[0].id, "lr-demo-03");

  const noMatch = filterLawyers({ query: "nonexistent-specialty-xyz" });
  assert.equal(noMatch.length, 0);
});

test("CR-002: validateEnquiryInput accepts valid enquiry and rejects invalid fields", () => {
  const validResult = validateEnquiryInput(
    {
      clientName: "Selamawit Bekele",
      contactEmail: "selam@example.com",
      contactPhone: "+251 911 223 344",
      practiceArea: PRACTICE_AREAS[0],
      preferredDate: "2026-12-28",
      consultationMode: "Online consultation",
      summary: "Seeking initial consultation regarding family mediation procedures.",
    },
    "2026-12-21",
  );

  assert.equal(validResult.valid, true);
  assert.equal(validResult.data.clientName, "Selamawit Bekele");
  assert.equal(validResult.data.consultationMode, "Online consultation");

  const invalidResult = validateEnquiryInput(
    {
      clientName: "A",
      contactEmail: "not-an-email",
      contactPhone: "abc",
      practiceArea: "Unsupported Area",
      preferredDate: "2026-12-01",
      summary: "Too short",
    },
    "2026-12-21",
  );

  assert.equal(invalidResult.valid, false);
  assert.ok(invalidResult.errors.clientName);
  assert.ok(invalidResult.errors.contactEmail);
  assert.ok(invalidResult.errors.contactPhone);
  assert.ok(invalidResult.errors.practiceArea);
  assert.ok(invalidResult.errors.preferredDate);
  assert.ok(invalidResult.errors.summary);
});

test("CR-002: buildEnquiryReference produces standardized reference identifier", () => {
  const ref = buildEnquiryReference(new Date("2026-12-21T10:15:00.000Z"));
  assert.match(ref, /^ENQ-20261221-\d{4}$/);
});

test("Delivery 4: change control form, three CRs, and change log exist and align", () => {
  const requiredDocs = [
    "docs/change-control/README.md",
    "docs/change-control/change-request-form.md",
    "docs/change-control/change-requests/CR-001.md",
    "docs/change-control/change-requests/CR-002.md",
    "docs/change-control/change-requests/CR-003.md",
    "docs/change-control/change-log.md",
  ];
  for (const docPath of requiredDocs) {
    assert.equal(existsSync(docPath), true, `${docPath} should exist`);
  }

  const changeLog = readFileSync("docs/change-control/change-log.md", "utf8");
  for (const crId of ["CR-001", "CR-002", "CR-003"]) {
    assert.equal(changeLog.includes(crId), true, `change-log.md should list ${crId}`);
  }
});
