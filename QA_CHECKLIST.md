# RPAT-IOSS — Full Quality Assurance (QA) Verification Checklist

**System:** Real Property Assessment Tracking & Inter-Office Synchronization System (Municipality of Pasacao & Camarines Sur Provincial Capitol, Pili)  
**Scope:** All **20 Screens** across Auth, Public Citizen Portal, Municipal Assessor, Provincial Capitol, and Municipal Treasury  
**Viewport Baseline:** Desktop `1440×900` @ 100% browser zoom (Chrome / Edge), DevTools Console open (`0` JS runtime errors)

---

## Pre-Test Setup & Credentials

1. Run `npm run dev` (or `npx tsc --noEmit && npm run build && npm run preview`).
2. Keep browser **DevTools -> Console** open throughout testing (`0` uncaught errors or React warnings).
3. Press **`F5` / `Ctrl+R`** anytime to reset in-memory state back to seeded records.

| Persona / Role | Employee ID | Password | Auto-Routed Workspace |
|---|---|---|---|
| **Assessor Clerk III** (`Liza M. Bañares`) | `PAS-ASSR-0824` | `Pasacao2026!` | Municipal Assessor (`FAAS Appraisal Engine`) |
| **Municipal Assessor** (`Ramon S. Alcantara`) | `PAS-ASSR-0102` | `Pasacao2026!` | Municipal Assessor (`FAAS Appraisal Engine`) |
| **Capitol Examiner** (`Engr. Roberto Villafuerte`) | `CAP-EXM-0419` | `Pasacao2026!` | Provincial Capitol (`Master Review Queue`) |
| **Capitol Chief Approver** (`Atty. Marisol P. Imperial`) | `CAP-APR-0001` | `Pasacao2026!` | Provincial Capitol (`CIS Sign-Off & Seal`) |
| **Treasury Cashier** (`Elena V. Reyes`) | `PAS-TRES-0311` | `Pasacao2026!` | Municipal Treasury (`Dashboard & Roll Ledger`) |
| **Public Taxpayer** (Citizen Portal) | *None required* | *N/A* | Direct URL `/citizen` |
| **Presenter Sandbox** (Optional Demo Mode) | *Role Bar* | *N/A* | Direct URL `/?demo=1` |

---

## Suite A — Authentication, Role Isolation & Routing (Screen 01 & `?demo=1`)

- [x] **A1. Clean Production Login:** Opening `/` renders **only** LGU Personnel Sign-In (no exposed cross-office switcher or citizen tabs when `?demo=1` is absent).
- [x] **A2. Blank Submit Prevention:** Clicking **Sign In** with empty fields displays an accessible inline error (`role="alert"`) and stays on `/`.
- [x] **A3. Invalid Employee ID Handling:** Entering `BAD-ID-999` + `Pasacao2026!` displays `"Unrecognized Employee ID..."` without crashing.
- [x] **A4. Show/Hide Password Toggle:** Clicking the eye icon toggles password masking cleanly and updates its accessible label.
- [x] **A5. Forgot Password Help:** Clicking **Forgot password / Access help?** expands MIS recovery guidance without breaking layout.
- [x] **A6. Role Auto-Routing:** Signing in with `PAS-ASSR-0824`, `CAP-EXM-0419`, `CAP-APR-0001`, and `PAS-TRES-0311` routes strictly to each persona's assigned office.
- [x] **A7. Sign Out Cleanup:** Clicking **Sign Out** returns cleanly to `/` and clears `currentUser`.
- [x] **A8. Presenter Mode Isolation:** Opening `/?demo=1` reveals the bottom **Presenter Demo Sandbox** bar; **Exit Demo Mode** strips `?demo=1` and hides the bar.

---

## Suite B — Municipal Assessor Workstation (Screens 03–12)

### B1. FAAS Appraisal Engine (`Screen1Assessor.tsx` — Screen 03)
- [x] **B1.1 SMV Locked Calculation:** Switching Land Classification updates unit value & assessment level automatically (`Residential 20%`, `Agricultural 40%`, `Commercial 50%`) and updates the right-hand **Live Draft e-TD Preview**.
- [x] **B1.2 Numeric Sanitizer (No `-`, `+`, `e`):** Typing `-e100` into Land Area, Unit Value, Floor Area, Building Unit Cost, Structure Cost, or Machinery Cost blocks `-`, `+`, `e`, and letters cleanly.
- [x] **B1.3 Year Sanitizer (4-Digit Only):** Year Built / Year Acquired strictly rejects letters/symbols and caps at 4 digits (e.g., `2022`).
- [x] **B1.4 BLGF PIN Sanitizer:** Property Index Number accepts only digits and hyphens (`024-18-0014-009-01`) and validates format before enabling Save/Endorse.
- [x] **B1.5 Sub-Component Toggles:** Checking **Include Building Improvement**, **Include Permanent Structure / Improvement**, and **Include Taxable Machinery** recalculates Market Value, Assessed Value, and Annual RPT (`2%` Basic + SEF).
- [x] **B1.6 Save Draft Confirmation:** Clicking **Save Appraisal Draft** opens `ConfirmActionModal` showing Owner, PIN, Classification, Market Value, and Assessed Value; **Cancel** aborts with zero changes; **Confirm & Save Draft** saves and fires a live toast.
- [x] **B1.7 Endorse Confirmation + Stay-in-Place:** Clicking **Sign Recommending Approval & Endorse to Pili** opens `ConfirmActionModal`; clicking **Confirm & Endorse to Pili** updates the Endorsement Queue count and toast while **staying on `FAAS Appraisal Engine`** (does NOT jump to `Endorsement Queue`).

### B2. Property Records Roll (`ViewAssessmentRoll.tsx` — Screen 04)
- [x] **B2.1 Roll Search & Filter:** Searching by TD (`TD-26-0002`), Owner, or Barangay filters accurately with zero horizontal table clipping at `1440px`.
- [x] **B2.2 Explicit Load to FAAS:** Clicking the edit/open action loads that property row into FAAS cleanly.

### B3. Georeferenced Cadastral Tax Map (`ViewCadastralTaxMap.tsx` — Screen 05)
- [x] **B3.1 Render & Pane Clipping:** Leaflet map loads all 9 Pasacao parcels inside its bordered `role="region"` card; tile/tooltip panes stay clipped (`overflow-hidden`) and never cover card headers.
- [x] **B3.2 Toggles & Basemaps:** Switching `By Land Class` <-> `By Tax Status` and `Street` / `Satellite` / `Minimal` updates polygon colors and basemap smoothly.
- [x] **B3.3 Parcel Inspection Tabs:** Clicking `TD-26-0002` (`Mario B. Santos`) updates `Inspector`, `BLGF PIN`, `Improvements`, and `Discrepancies` right-side panels cleanly.
- [x] **B3.4 Boundary Update Confirmation:** Re-plotting `>=3` polygon vertices and clicking **Save Updated Boundary** opens `ConfirmActionModal` with vertex count & computed sqm before saving.
- [x] **B3.5 Plot New Parcel Confirmation:** Plotting `>=3` corners, filling Owner/BLGF PIN/Classification/Area, and submitting **Save Plotted Parcel to Map** or **Save & Open in FAAS Appraisal** opens `ConfirmActionModal` before saving geometry, reserving PIN, and creating a Draft docket.
- [x] **B3.6 Reserve BLGF PIN Confirmation:** In `BLGF PIN` tab, collision detection blocks duplicate PINs; valid new PINs open `ConfirmActionModal` before adding to **Reserved BLGF PIN Log**.
- [x] **B3.7 Link Improvement Confirmation:** In `Improvements` tab, submitting valid building data opens `ConfirmActionModal` showing `<LandPIN>-<BldgCode>` before linking.
- [x] **B3.8 Flag & Resolve Discrepancy Confirmations:** In `Discrepancies` tab, **Flag Parcel Discrepancy** and **Resolve** both open `ConfirmActionModal` before updating ticket status and map dashed outline.

### B4. Endorsement Queue (`ViewEndorsementQueue.tsx` — Screen 06)
- [x] **B4.1 Explicit Batch Scope:** Transmission button stays disabled when `0` checkboxes are checked and shows exact eligible count when checked.
- [x] **B4.2 Batch Transmit Confirmation:** Clicking transmit opens `ConfirmActionModal` listing the exact selected Docket IDs (`PAS-2026-...`) before sending to Pili Capitol.

### B5. Certifications & CTC (`ViewCertifications.tsx` — Screen 07)
- [x] **B5.1 Fee Sanitizer & Proof Gate:** Fee input blocks `-e`; button stays disabled unless Proof of Ownership (`when applicable`), Treasury OR No. (`>=4` chars), Requestor, and Fee (`>0`) are valid.
- [x] **B5.2 Issue Certification Confirmation:** Submitting opens `ConfirmActionModal`; confirming adds the certificate to the log and renders the printable preview + QR code.

### B6. Liens & Mortgages (`ViewLiensMortgages.tsx` — Screen 08)
- [x] **B6.1 Record Encumbrance Confirmation:** Selecting `Annotate Mortgage` / `Cancel Mortgage` with valid parcel, mortgagee bank, notice ref, and OR opens `ConfirmActionModal` before logging.

### B7. TD Validation, PIN/ARP & Ocular (`ViewValidationPinId.tsx` — Screen 09)
- [x] **B7.1 TD Validation & Multi-Match:** Validating existing TD returns match; ambiguous prefix triggers multi-match disambiguation prompt cleanly.
- [x] **B7.2 PIN/ARP Collision & Confirmation:** Duplicate PIN shows collision warning and disables submit; valid PIN/ARP opens `ConfirmActionModal` before reserving.
- [x] **B7.3 Schedule & Verify Ocular Confirmations:** **Schedule 1-Day Ocular Inspection** and **Mark Identified** both open `ConfirmActionModal` before creating/updating ocular status.

### B8. Historical Cadastre Vault (`ViewLegacyVault.tsx` — Screen 10)
- [x] **B8.1 Archive Search & Viewer:** Searching `1949` filters legacy ledger entries cleanly.
- [x] **B8.2 Digitize Archive Confirmation:** Submitting **Save to Historical Vault** opens `ConfirmActionModal` before saving.
- [x] **B8.3 Migrate to Modern FAAS + Stay-in-Place:** Submitting **Create Modern Property Record & Open in FAAS** opens `ConfirmActionModal`; confirming creates the modern docket, shows confirmation toast, and **stays on `Historical Cadastre Vault`** (does NOT jump to `FAAS Appraisal Engine`).

### B9. SMV Matrix 2024 (`ViewSmvMatrix.tsx` — Screen 11)
- [x] **B9.1 Notice Revision & Add Subclass Confirmation:** Both revising an existing SMV rate and adding a new subclass open `ConfirmActionModal` (warning color + Ordinance & Effective Date summary) before updating live SMV rates.
- [x] **B9.2 Explicit Apply to FAAS:** Clicking an explicit Apply/Use button from the matrix loads the chosen rate into FAAS.

### B10. Problem & Deficiency Log (`ViewProblemResolution.tsx` — Screen 12)
- [x] **B10.1 Resubmit Flagged Docket Confirmation:** Typing corrective remarks for `PAS-2026-0847` and clicking **Upload Fix & Resubmit to Pili** opens `ConfirmActionModal` before changing status.
- [x] **B10.2 Log Ticket & Mark Resolved Confirmations:** Both **Log Assessment Problem Ticket** and **Mark Resolved** open `ConfirmActionModal` before mutating tickets.

---

## Suite C — Provincial Capitol Pipeline (Screens 13–16)

- [x] **C1. Master Review Queue (`Screen2CapitolMasterQueue.tsx` — Screen 13):** Signed in as `CAP-EXM-0419`, filtering by `Pasacao` shows newly endorsed dockets immediately; clicking **Inspect** opens Dual-Pane Inspection for that docket.
- [x] **C2. Dual-Pane Previous/Next Navigation (`Screen2CapitolInspection.tsx` — Screen 14):** Visible **Previous** and **Next** labels match their accessible names (WCAG 2.5.3); clicking steps cleanly across queued dockets.
- [x] **C3. 4-Check Statutory Gate + Forward Confirmation + Stay-in-Place:** **Forward to Provincial Assessor Sign-Off** stays disabled until all 4 statutory checks are ticked -> opens `ConfirmActionModal` -> confirming increments `CIS Sign-Off & Seal` badge and **stays on `Dual-Pane Inspection`**.
- [x] **C4. Flag Discrepancy Modal + Stay-in-Place (`Screen2Capitol.tsx`):** Clicking **Flag Discrepancy**, checking item(s) / adding remarks, and dispatching updates `Correction Recovery` badge and **stays on `Dual-Pane Inspection`**.
- [x] **C5. Correction Recovery (`Screen4CapitolDeficiencyTracker.tsx` — Screen 15):** Lists `PAS-2026-0847` (`DEF-01`) and newly flagged items; **Re-inspect Docket** opens Inspection.
- [x] **C6. CIS Statutory Consent + Confirmation + Stay-in-Place (`Screen3CapitolSignoff.tsx` — Screen 16):** Signed in as `CAP-APR-0001`, **Apply SHA-256 Signature, Issue CIS & Sync** stays disabled until consent box is checked -> opens `ConfirmActionModal` -> confirming generates SHA-256 digest, CIS Serial, SVG QR, syncs to Treasury roll, increments `Issued CIS Seals` tab count, and **stays on `Pending Sign-Off`**.

---

## Suite D — Municipal Treasury Office (Screens 17–20)

- [x] **D1. Live Capitol Sync (`Screen3TreasuryDashboard.tsx` — Screen 17):** Signed in as `PAS-TRES-0311`, newly CIS-approved dockets appear automatically on `Dashboard & Roll Ledger` with zero manual upload.
- [x] **D2. Multi-Cue StatusChips & Table Fit:** `Paid`, `Partial`, and `Unpaid` chips show icon + border + legible contrast (`>=4.5:1`); 8-column table renders cleanly at `1440×900` with zero horizontal clipping.
- [x] **D3. Postel's Law Fuzzy Search Recovery:** Typing `TD-26-0080` (transposed from `Treasurer_Collections.tsv`) displays *"Did you mean TD-26-0008?"* and clicking **Apply TD-26-0008** recovers `TD-26-0008` in 1 click.
- [x] **D4. Tax Billing Calculator Math (`Screen3TreasuryBilling.tsx` — Screen 18):** Selecting **Bill & Collect** on `TD-26-04912` computes `₱1,080` Basic + `₱1,080` SEF = `₱2,160.00` − `10%` Q1 discount (`₱216.00`) = `₱1,944.00` net due; **Proceed to Cashier Window #3** opens Cashier.
- [x] **D5. Cashier Window #3 Error Prevention (`Screen3TreasuryCashier.tsx` — Screen 19):**
  - Payor Name auto-fills (`Juan M. Dela Cruz`).
  - Cash tender rejects `-`, `+`, `e`, and letters.
  - Entering `1000` shows insufficient warning and keeps Step 1 disabled.
  - Entering `2000` computes `₱56.00` change and unlocks **Step 1: Review Payment & Confirm Settlement**.
- [x] **D6. Two-Step Confirmation + Stay-in-Place:** Step 2 modal summarizes exact total, tender, and change; clicking **Confirm & Issue Form 56** updates `TD-26-04912` to `Paid`, fires toast, and **stays on `Cashier Window #3`** (does NOT auto-jump to `Tax Clearance & Form 56`).
- [x] **D7. Tax Clearance & Form 56 (`Screen3TreasuryClearance.tsx` — Screen 20):** Opening **Tax Clearance & Form 56** from sidebar shows Official Receipt Form 56, Tax Clearance serial, SVG QR code, and `Return to Dashboard` navigation.

---

## Suite E — Standalone Public Citizen Portal (`/citizen` — Screen 02)

- [x] **E1. Zero-Login Public Access:** Visiting `/citizen` renders cleanly without staff authentication or internal sidebar exposure.
- [x] **E2. Live Docket Tracker & RA 10173 Masking:** Tracking `PAS-2026-0849` (or `TD-26-04912`) displays masked owner name and real-time assessment milestones synchronized from Assessor/Capitol/Treasury updates; invalid code shows helpful not-found state.
- [x] **E3. Citizen's Charter Requirements Checklist:** Switching across all 6 transaction types updates statutory turnaround time, fees, checklist items, and live percentage readiness bar.

---

## Suite F — WCAG 2.2 AA Accessibility, Keyboard & Build Checks

- [x] **F1. Keyboard Skip Links (WCAG 2.4.1):** Pressing `Tab` on `/` reveals **Skip to sign-in form** (`#login-main`); pressing `Tab` on `/citizen` reveals **Skip to citizen portal content** (`#citizen-main`).
- [x] **F2. Keyboard Modal Dismissal & Focus:** `ConfirmActionModal` focuses Cancel safely on open and closes cleanly on **`Escape`** or backdrop click without committing changes.
- [x] **F3. Form Labels & Targets (WCAG 4.1.2 / 2.5.8):** All inputs, selects, icon buttons, and checkboxes have accessible labels and `>=24×24px` (buttons `>=44px` height) interactive targets (`0` `axe-core` WCAG 2.2 AA violations).
- [x] **F4. Collapsible Focus Mode:** Sidebar toggle collapses and expands cleanly across Assessor, Capitol, and Treasury layouts.
- [x] **F5. Clean Console & Build:**
  - `npx tsc --noEmit` -> `0` errors
  - `npm run build` -> `0` errors
  - Browser DevTools Console -> `0` JS/React runtime exceptions
  - Automated audit reference (`accessibility_audit_report.md`): **20/20 screens at 100/100 Google Lighthouse Accessibility, 0 `axe-core` WCAG 2.2 AA violations**.

---

## QA Sign-Off Summary

| Suite | Scope | Passed | Failed | Notes / Tester / Date |
|---|---|---:|---:|---|
| **A** | Auth, Role Isolation & `?demo=1` (`A1–A8`) | 8 | 0 | Automated Puppeteer (`chrome.exe`, `1440×900`) • 2026-11-30 |
| **B** | Municipal Assessor (`B1.1–B10.2`) | 32 | 0 | Automated Puppeteer + ConfirmActionModal checks • 2026-11-30 |
| **C** | Provincial Capitol Pipeline (`C1–C6`) | 6 | 0 | Automated Puppeteer + WCAG 2.5.3 label & stay checks • 2026-11-30 |
| **D** | Municipal Treasury Office (`D1–D7`) | 7 | 0 | Automated Puppeteer + `TD-26-0080 -> TD-26-0008` recovery • 2026-11-30 |
| **E** | Public Citizen Portal (`E1–E3`) | 3 | 0 | Automated Puppeteer + RA 10173 privacy masking • 2026-11-30 |
| **F** | Accessibility, Keyboard & Build (`F1–F5`) | 5 | 0 | `axe-core` (`0` violations) + `0` JS runtime errors • 2026-11-30 |
| **TOTAL** | **All 61 Cases Across All 20 Screens** | **61** | **0** | **100% Automated QA Pass (`qa-results.json`)** • 2026-11-30 |
