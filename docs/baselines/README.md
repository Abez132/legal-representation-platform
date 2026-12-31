# Baseline Management (Deliverable 5)

**Project:** Online Platform for Finding and Managing Legal Representation in Addis Ababa  
**Institution:** Addis Ababa Science and Technology University (AASTU), Department of Software Engineering  
**Team:** Group 3  
**SCMP Reference:** `SCI-DOC-001`, Version 1.1 — Section 5.3 (Baselines) & Section 8.2 (Configuration Status Accounting)  

## 1. Purpose of Baseline Management

A **baseline** is a formally identified, immutable snapshot of controlled Software Configuration Items (SCIs) at a defined project milestone. In accordance with SCMP Section 5.3, baselines serve as the authoritative reference point for change control, audits, regression checks, and reproducible builds. Once tagged, a baseline commit is never rewritten; future changes proceed only through Change Requests on dedicated branches merged via Pull Request into `main`.

## 2. Defined Project Baselines

| Baseline ID | Name | Git Tag | Target Commit | Commit Date | Purpose |
| --- | --- | --- | --- | --- | --- |
| `BL1` | Repository Setup Baseline | `BL1` | `fadfa47` | 2026-11-07 | Earliest repository snapshot containing initial documentation hierarchy, naming conventions, and CI inventory. (Co-located with `baseline-v0.1.0`.) |
| `BL2` | Working Prototype Baseline | `BL2` | `b02d053` | 2026-12-21 | Merged `main` state (PR `#7`) containing the working Next.js prototype, implemented Delivery 4 changes (`CR-001`, `CR-002`), automated tests, and Change Control records. |

## 3. Baseline Identification Procedure

1. Inspect the full Git commit graph (`git log --oneline --decorate --graph --all`) and existing tags (`git tag -n`).
2. Confirm the earliest historical commit satisfying `BL1` (repository structure, initial docs, and CI list) and the merged `main` commit satisfying `BL2` (working prototype with `CR-001` and `CR-002` implemented and tested).
3. Verify each candidate commit's tracked tree using `git ls-tree -r --name-only <commit>` before assigning any tag.
4. Distinguish historical Git commit dates from the date baseline records are documented.

## 4. Git Tagging Procedure

Create annotated (non-lightweight) Git tags directly on the verified historical commits — never on a later documentation commit:

```bash
git tag -a BL1 fadfa47213fd6c1f8d9d8889b904466bab18f356 -m "BL1 - Initial repository setup, documentation, and CI identification"
git tag -a BL2 b02d0536dca6c058b4c3b6d2e2a987b296b6edbb -m "BL2 - Working prototype with approved CR implementations (CR-001, CR-002)"
git push origin BL1 BL2
```

## 5. Baseline Verification Procedure

```bash
git tag -n
git show BL1 --no-patch
git show BL2 --no-patch
git diff BL1..BL2 --stat
git ls-tree -r --name-only BL1
git ls-tree -r --name-only BL2
```

Verify that both annotated tags exist locally and on GitHub, resolve to the exact hashes recorded above, contain the expected CIs, and match the CI Inventory (`docs/configuration/ci-inventory.md`) and Baseline Register (`docs/configuration/baseline-register.md`).

## 6. Baseline Records

- [`BL1-baseline-record.md`](BL1-baseline-record.md) — One-page record for **BL1: Repository Setup Baseline**
- [`BL2-baseline-record.md`](BL2-baseline-record.md) — One-page record for **BL2: Working Prototype Baseline**
