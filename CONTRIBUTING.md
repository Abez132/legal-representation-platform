# Contributing Guidelines

Thank you for contributing to the **Legal Representation Platform** (Addis Ababa Science and Technology University — Department of Software Engineering, Group 3).

All repository changes are governed by the **Software Configuration Management Plan** (`SCMP-LR-001` / `SCI-DOC-001`, Version 1.1).

## 1. Branching Rules

- **`main`**: Contains only reviewed, verified, and approved project code. **Never push development commits directly to `main`.**
- **Feature branches:** `feature/LR-<id>-<short-description>` (originating from `main`)
- **Bugfix branches:** `bugfix/LR-<id>-<short-description>`
- **Hotfix branches:** `hotfix/LR-<id>-<short-description>`
- **Release branches:** `release/<MAJOR.MINOR.PATCH>`

## 2. Commit Message Convention

Keep each commit focused on a single logical change and prefix commit messages with the Change Request or Issue identifier:

```text
LR-<id>: <concise imperative description>
```

Examples:
- `LR-001: establish repository documentation structure`
- `LR-002: add repository contribution guidelines`

Do not commit `node_modules/`, `.next/`, `tsconfig.tsbuildinfo`, `.env`, `.env.local`, credentials, tokens, or unnecessary generated files.

## 3. Local Verification Before Opening a Pull Request

Run all automated checks locally before pushing your branch:

```bash
npm install
npm run db:generate
npm test
npm run lint
npx tsc --noEmit
npm run build
```

## 4. Pull Request Process

1. Link the Pull Request to its registered Change Request (`LR-XXX`) and describe the scope of changes.
2. Include verification output (`npm test`, `npm run lint`, `npx tsc --noEmit`, `npm run build`).
3. Ensure the GitHub Actions **Validate project** workflow (`.github/workflows/ci.yml`) passes on the PR.
4. Request peer review from at least one team member per SCMP Section 6.2 and Section 7.5, resolve any review comments, and merge only after approval.
5. Update affected documentation, CI inventory entries, or release records in the same change set when applicable.

## 5. Security and Data Privacy

- Supply database configuration using `.env` (copied from `.env.example`) locally; never commit `.env` or secrets.
- Use only synthetic or anonymized test data during development and testing.
