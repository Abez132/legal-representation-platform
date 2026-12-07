import assert from "node:assert/strict";
import { existsSync, readFileSync, statSync } from "node:fs";
import test from "node:test";

const mandatoryDirectories = [
  "docs/configuration",
  "docs/requirements",
  "docs/design",
  "docs/scmp",
  "docs/testing",
  "src/app",
  "src/lib",
  "tests",
  "releases",
  "prisma",
  ".github/workflows",
];

const governanceFiles = [
  "README.md",
  "CONTRIBUTING.md",
  "CHANGELOG.md",
  ".gitignore",
  "package.json",
  "package-lock.json",
  "docs/testing/test-plan-and-verification.md",
  "releases/release-process-and-checklist.md",
  "releases/v0.2.0-release-record.md",
];

test("mandatory repository directories exist", () => {
  for (const dir of mandatoryDirectories) {
    assert.equal(existsSync(dir), true, `${dir} should exist`);
    assert.equal(statSync(dir).isDirectory(), true, `${dir} should be a directory`);
  }
});

test("repository governance and testing documentation files exist", () => {
  for (const file of governanceFiles) {
    assert.equal(existsSync(file), true, `${file} should exist`);
  }
});

test("gitignore excludes environment secrets and build artifacts", () => {
  const gitignore = readFileSync(".gitignore", "utf8");
  for (const pattern of ["node_modules/", ".next/", ".env"]) {
    assert.equal(gitignore.includes(pattern), true, `.gitignore should exclude ${pattern}`);
  }
});

test("package.json exposes required verification scripts", () => {
  const pkg = JSON.parse(readFileSync("package.json", "utf8"));
  for (const scriptName of ["test", "lint", "build"]) {
    assert.equal(typeof pkg.scripts?.[scriptName], "string", `package.json should define ${scriptName}`);
  }
});
