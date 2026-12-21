# Change Request (CR) Form

**Project:** Online Platform for Finding and Managing Legal Representation in Addis Ababa  
**Configuration Item:** `LR-CI-DOC-012`  
**Document Version:** 1.0  
**SCMP Reference:** `SCI-DOC-001`, Version 1.1 — Section 7 (Change Control Procedure)  

## 1. Purpose

This Change Request (CR) Form provides a standardized mechanism for proposing, evaluating, approving, implementing, verifying, and closing modifications to controlled Software Configuration Items (SCIs) in `legal-representation-platform`. Using one uniform form prevents unreviewed changes to baselined artifacts, preserves requirements-to-code traceability, and ensures security, architectural, and schedule impacts are assessed before code is merged into `main`.

## 2. Submission and Review Procedure (SCMP Section 7.3 & 7.5)

1. **Submit:** Any team member or stakeholder identifies a defect, requirement gap, enhancement, or security/infrastructure need and completes a new CR record under `docs/change-control/change-requests/CR-XXX.md` (and registers a corresponding GitHub issue when tracking remotely).
2. **Register:** The Project Manager (`Abraham Sisay`) or SCM Manager (`Abenezer Yirgalem`) assigns the unique CR identifier (`CR-XXX`), records the submission in [`change-log.md`](change-log.md), and confirms affected Configuration Items against [`docs/configuration/ci-inventory.md`](../configuration/ci-inventory.md).
3. **Assess:** Responsible developers and reviewers evaluate technical impact, baseline/dependency risk, effort, and alignment with the Software Requirements Specification (`LR-CI-REQ-001`).
4. **Decide (Approval Levels per SCMP Section 7.5):**
   - *Small implementation change within an approved requirement:* Peer reviewer and passing automated tests.
   - *Requirement, interface, or design change affecting scope or baseline:* Change Control Board (CCB); Project Supervisor (`Yimer`) if required.
   - *Security, privacy, data model, or major architecture change:* CCB including Security / Technical Reviewer (`Abenezer Daniel`) and Project Supervisor (`Yimer`).
5. **Implement:** Approved changes are developed on a dedicated feature branch (never directly on `main`). Changes that lack required approvals, dependencies, or infrastructure are marked **Deferred** or **Rejected** with documented rationale.
6. **Verify:** QA / Tester (`Aelaf Anteneh`) or a peer reviewer runs automated checks (`npm test`, `npm run lint`, `npx tsc --noEmit`, `npm run build`) and validates acceptance criteria.
7. **Merge and Update:** After Pull Request review and passing CI checks, the change is merged into `main`, affected CI records are updated, and the Change Log is finalized.
8. **Close:** Record the implementation commit/PR reference, final status, and closure date.

---

## 3. Standard Change Request Template

| Field | Entry |
| --- | --- |
| **Change Request ID** | `CR-XXX` |
| **Request title** | Concise summary of the proposed change |
| **Requester** | Name and SCMP role |
| **Submission date** | `YYYY-MM-DD` |
| **Change category** | Enhancement / Defect Fix / Security / Data Model / Infrastructure / Documentation |
| **Priority** | High / Medium / Low |
| **Affected Configuration Items (CIs)** | List exact CI IDs and repository paths from `ci-inventory.md` |
| **Approval decision** | Proposed / Approved / Deferred / Rejected |
| **Reviewer or approver** | Assigned reviewer(s) / CCB authority (record actual status; do not fabricate) |
| **Implementation commit or pull request reference** | Feature branch, commit hash, or GitHub PR URL |
| **Final status** | Proposed / Deferred / Implemented and Locally Verified / Merged / Closed |
| **Closure date** | `YYYY-MM-DD` or `Open / Pending merge` |

### Problem or reason for the change
Describe the observed deficiency, gap, or defect in the current repository state, referencing exact files and behavior.

### Detailed change description
Specify the exact scope of proposed modifications (modules, API routes, UI components, schema, tests, documentation). Clearly separate **proposed scope** from **implemented scope**.

### Business or technical justification
Explain why the change is necessary and map it to SRS requirements (`LR-FR-*`, `LR-NFR-*`) or SCMP objectives.

### Impact analysis
Evaluate effects on application architecture, existing routes/UI, database schema, dependencies, backward compatibility, and automated checks.

### Risk assessment
Identify technical, security, privacy, or schedule risks and their mitigations.

### Estimated implementation effort
Provide realistic effort estimate (e.g., Small: 2–4 hours, Medium: 1–2 days, Large: 3+ days) and prerequisites.

### Implementation details
Record what was actually built (files created/updated) or clearly explain why implementation was deferred.

### Testing and verification results
Record exact commands executed (`npm test`, `npm run lint`, `npx tsc --noEmit`, `npm run build`) and observed outcomes.
