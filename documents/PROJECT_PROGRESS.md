# MyPad / Key Strokes — Project Progress

Last updated: 2026-12-08 (Asia/Beirut)  
Current stage: M1 text, table, code and editable equation prototypes implemented; M1 feasibility gates remain open. Broader specification adoption is still pending.

## How to use this record

Read this file and both specifications before resuming. Update checkboxes, evidence, decisions, next action and log after each work session. Keep historical evidence even when a later test changes the status. This file supports continuity; it does not guarantee recall of unrecorded chats.

- `[x]` means completed with the evidence level stated beside it.
- `[ ]` means pending, unverified, deferred or proposed—not completed.
- **Verified locally:** inspected in this workspace on the update date.
- **Historical evidence:** user-provided output or explicit user confirmation in the referenced chat; not rerun here.
- **Reported:** earlier assistant summary, without the underlying artifact available here.
- **Proposed:** a recommendation, not approval or implementation.
- Record approval only with an explicit user decision, date and source. Preselected recommendations and prior assistant claims are not approval.

## Sources and project identity

| Source | Role and authority |
|---|---|
| [My Pad Reqs.original.md](My%20Pad%20Reqs.original.md) | Preserved original product vision: 56 numbered requirements, with number 12 duplicated. |
| [Key Strokes Specification.md](Key%20Strokes%20Specification.md) | Version 0.1 proposed baseline, prepared 2026-12-02; proposed decisions, architecture, acceptance scenarios and M0–M9. |
| [Tauri and Typescript project](chatgpt-conversation://6b12a122-9228-83eb-a43b-814b5c622820) | Historical environment outputs, Windows confirmation, macOS allocation failures and continuity request. |
| Current checklist request, 2026-12-08 | Authorizes creating and retaining this editable progress record; does not authorize product implementation. |

MyPad is the project name; Key Strokes is the proposed application name. The vision is a keyboard-first, offline-first structured notebook with editable objects and optional accepted transformations. Windows is the original primary release target; AI and web are postponed. macOS build experiments do not establish a production support commitment.

The separate environment experiment is `/home/lenovo/Projects/tauri-test`, with historical repository [Anthobad/tauri-test](https://github.com/Anthobad/tauri-test). It is not the MyPad application repository. The current Windows project folder contained the two specifications before this checklist was created; no application source or `.git` directory was present in its top-level listing. The WSL project and remote repository were not inspected in this session.

## Completed documentation and environment tasks

- [x] Both specification files are retained in this project folder. **Verified locally.**
- [x] WSL 2 and Ubuntu x86-64 configured. **Historical output:** WSL 2.7.3.0, WSLg 1.0.73, Ubuntu 26.04 LTS.
- [x] General build tools and Git available. **Historical output:** GCC/G++ 15.2.0, Make 4.4.1, CMake 4.2.3, Git 2.53.0.
- [x] Node.js, npm, Rust and Tauri dependencies detected by the test project. **Historical diagnostic output;** versions below.
- [x] GitHub CLI authenticated and Git identity configured. **Historical output.** Credentials are not copied into this record.
- [x] WSLg GUI operation confirmed. **User confirmation:** “dont worry xeyes worked”.
- [x] Separate React/TypeScript/Tauri test scaffold created and dependencies usable. **Historical diagnostic and build evidence.**
- [x] Linux development build compiled and opened. **User output and confirmation;** Mesa warnings remained.
- [x] Linux release application opened. **User confirmation.** Earlier assistant reported four Linux packages generated; each package's installation remains unverified.
- [x] Root and Rust `.gitignore` rules reviewed. **Historical pasted files:** dependencies, frontend output, Rust target and generated schemas excluded.
- [x] Private `tauri-test` repository created and pushed to `main`. **Historical GitHub CLI success output.**
- [x] Manual cross-platform GitHub Actions workflow added and dispatched. **Historical run output:** run `47875577921`.
- [x] Windows x64 compilation and executable/installer uploads succeeded. **Historical job output:** job `146826278252`, 10m33s. This does not verify installer execution.
- [x] Native Windows application ran successfully. **User confirmation:** “windows worked”; exact feature and installer coverage was not enumerated.
- [x] Editable progress checklist created in the local MyPad project folder. **Verified locally, 2026-12-08.**

Do not reuse earlier percentage-complete claims: they used changing denominators and mixed environment preparation with product milestones. Environment “Phase 0” is separate from specification milestone M0.

## Pending environment validation and known issues

- [ ] Retry and record macOS ARM64 compilation and packaging.
- [ ] Retry and record macOS Intel compilation and packaging.
- [ ] Test actual launch, rendering, keyboard behavior and installation on real supported Macs; signing/notarization remain future distribution work.
- [ ] Verify Windows MSI and NSIS installation/uninstallation separately from the successful native launch.
- [ ] Independently test any Linux packages intended for distribution.
- [ ] Review action-runtime deprecation warnings and select supported action versions at implementation time; earlier upgrade suggestions are not evidence that changes were applied.
- [ ] Confirm whether the NVM/npm `prefix`/`globalconfig` startup warning is permanently resolved after restarting Ubuntu. A fix and `~/.npmrc.backup` were discussed; backup deletion/restoration is not confirmed.
- [ ] Investigate Mesa/WSLg acceleration only if rendering or performance warrants it. Successful window opening does not establish hardware acceleration.
- [ ] Recheck physical disk space before large builds. Historical C: free space was about 43–46 GB; WSL virtual capacity is not physical free space.
- [ ] Add this record and both specifications to the eventual MyPad source repository when that repository is identified. No commit, push or cloud-project attachment was performed here.

Historical macOS failure evidence: [run 47875577921](https://github.com/Anthobad/tauri-test/actions/runs/47875577921), jobs `146826277497` (ARM64) and `146826278221` (Intel), both ended after 15m03s because no hosted runner acquired the job. Neither reached compilation. Both requested `macos-latest`; current runner labels/architecture and availability must be checked before changing the workflow. There is no later successful retry in the reviewed record. The overall run failed despite the successful Windows job.

## Stack: demonstrated versus proposed

| Layer | Evidence / current standing |
|---|---|
| Development workflow | WSL Ubuntu development; Linux local testing; Windows native build through GitHub Actions demonstrated historically. |
| Desktop/UI baseline | Tauri 2 + Rust + React + TypeScript + Vite selected in discussion and demonstrated in `tauri-test`; product feasibility gates remain. |
| Historical tool versions | Node 24.23.0; npm 11.21.3; rustc/Cargo 1.100.1; rustup 1.29.3; Tauri API/CLI 2.13.0; opener JS plugin 2.7.3; WebKitGTK 2.52.6; GTK 3.24.52; OpenSSL 3.5.5; librsvg 2.61.3. These are chat snapshots, not current pins or recommendations. |
| Document editor | Tiptap open-source core / ProseMirror proposed; focus, selection, IME and shared undo must be proven. |
| Math/code | MathLive 0.111.4 equation adapter implemented provisionally; native compatibility and final adoption pending. Code remains a ProseMirror code block; computation engine and CodeMirror 6 are not installed. |
| Local storage | Rust-owned SQLite, transactions, WAL, outbox and recovery proposed; not implemented. |
| Visual objects | Typed vendor-independent payloads; SVG/Canvas and renderer evaluation proposed. Earlier library suggestions are candidates, not commitments. |
| Cloud | Managed authentication/PostgreSQL/private storage candidate; provider deferred. Earlier Supabase suggestion is not a final selection. |
| AI | Deferred server-side provider adapter; privacy, costs and retention undecided. |

## PD-01–18 approval register

PD-02 is approved by the scoped M1 task specification (`specs/01-M1-prototype.md`), applied on 2026-12-08. All other PDs remain proposed; the scoped implementation request does not adopt the full baseline. This register summarizes specification §2; consult the full specification for details. Later approval must include date/source and any amendment.

| ID | Proposed resolution | Approval status | Approval date / evidence |
|---|---|---|---|
| PD-01 | One local guest pad; account for sync/cloud AI; confirmed migration; guest AI initially disabled | Pending | — |
| PD-02 | Local save after 500 ms idle, maximum two-second dirty interval during continuous typing, separate from cloud sync | Approved; persistence deferred in this first step | 2026-12-08; `specs/01-M1-prototype.md` and user request to implement it |
| PD-03 | Revision checks, advisory leases and preserved conflict branches | Pending | — |
| PD-04 | Central contextual keyboard dispatcher; focused object owns its keys | Pending | — |
| PD-05 | Optional stored title separate from derived first-five-word preview | Pending | — |
| PD-06 | Normal math Backspace; explicit convert-to-text command | Pending | — |
| PD-07 | No general import; narrow image, CSV/TSV and recovery exceptions | Pending | — |
| PD-08 | PDF-only initial document export; recovery backup/restore; app-managed storage | Pending | — |
| PD-09 | Defer all cloud AI including passive detection; keep offline algorithms | Pending | — |
| PD-10 | Gated internal builds; M3 usable private build versus M7 full Windows release | Pending | — |
| PD-11 | Explicit commands/constrained detection; ordinary keywords do not trigger UI | Pending | — |
| PD-12 | Measured latency/precision targets instead of perfect detection guarantees | Pending | — |
| PD-13 | Validated Unicode names, safe rendering and parameterized storage | Pending | — |
| PD-14 | Configurable Ctrl+Shift+Space navigation and Ctrl+N pad creation | Pending | — |
| PD-15 | Optional semantic headings; no automatic heading detection | Pending | — |
| PD-16 | Session undo plus bounded recovery snapshots and trash | Pending | — |
| PD-17 | Wrap pad navigation visually, never duplicate IDs; notebook ends remain bounded | Pending | — |
| PD-18 | Maximized startup, normal window controls, opt-in fullscreen | Pending | — |

Important unresolved differences: the original ten-minute save rule differs from the baseline's 500ms idle/two-second maximum dirty target and 60-second dirty sync request; original Windows-key shortcuts differ from PD-14; original V1 scope is not satisfied by M3. Discussion alone does not resolve these differences.

## M0–M9 development checklist

All milestone scopes and gates below are **proposed**, from specification §12. None is complete. Check subtasks only after implementation/evidence; record acceptance separately from delivery.

### M0 — Specification adoption — pending

- [x] Preserve and review both specification documents for this continuity record.
- [ ] Resolve PD-01–18 with explicit approval, rejection or amendment.
- [ ] Agree supported math grammar, object boundaries and reference hardware.
- [ ] Agree M3 private-build scope versus full original Windows V1 through M7.
- [ ] Record baseline acceptance and explicit authorization to begin implementation.

Exit gate: product owner accepts the baseline and authorizes implementation. Creating this checklist does not satisfy that gate.

### M1 — Editor feasibility — in progress

- [x] Implement initial text-only Tiptap/ProseMirror canvas with paragraphs, bold, italic and session undo/redo. **Verified locally:** production build and transaction smoke check. **User verification in `specs/02-M1-prototype-continuation.md`:** app opens, text formatting and undo/redo work.
- [x] Add table/code prototypes with temporary insert controls, cell navigation/new-row Tab, code indentation, Ctrl+Enter exit and one document history. **Automated:** seven editor keyboard/transaction tests passed; native user validation pending.
- [x] Investigate bounded undo and add guarded temporary table row/column controls. **Automated at delivery:** 16 tests passed. **User verification in `specs/04-M1-prototype-continuation.md`:** latest undo behavior and table controls work. History remains 100 events with a 500 ms typing-group delay.
- [ ] Validate table/code navigation, new row/column controls, focus, selection boundaries and shared undo in the native app.
- [x] Implement inline/display MathLive equation prototypes storing LaTeX, with document-history routing and temporary controls. **Automated:** adapter/parser checks pass; real MathLive input/selection/history still pending.
- [ ] Validate equations with prose/tables/code, keyboard focus/exit, selection, Backspace and shared undo in the native Tauri window. MathLive remains provisional; PD-06 is not adopted.
- [ ] Implement the agreed visual design; temporary prototype controls are not final design acceptance.
- [ ] Implement the contextual selection toolbar.
- [ ] Demonstrate IME and keyboard entry/exit behavior.
- [ ] Measure Tauri startup and prove the print/PDF route.
- [ ] Record the stack decision based on prototype results.

Exit gate: navigation, IME, shared undo and print route demonstrated. Starter-app compilation does not meet this gate.

### M2 — Durable offline core — not started

- [ ] Build guest workspace, notebooks/pads/sections and notch navigation.
- [ ] Add text formatting and local search.
- [ ] Implement SQLite saves, state indicators, migrations and recovery.
- [ ] Verify crash/write-failure/migration behavior, exact save/reopen fidelity and keyboard navigation.

Exit gate: data survives tested failures and reopen; keyboard navigation complete.

### M3 — First usable private build — not started

- [ ] Implement suggestion preview/accept/reject/invalidation lifecycle.
- [ ] Add lists, code, equations, numeric calculator and tables.
- [ ] Add links, images and PDF export.
- [ ] Run applicable specification §11 offline scenarios; assess false-positive corpus and latency targets on the agreed hardware.

Exit gate: relevant offline acceptance scenarios pass. This is not completion of the original public V1 vision.

### M4 — Accounts and sync — not started

- [ ] Select provider; implement verified email/password/OTP and guest migration.
- [ ] Add atomic outbox, revision protocol, leases, conflict copies and trash.
- [ ] Test two-device offline edits, deletions, retries, logout and account deletion.

Exit gate: preserve user data across conflicts and failures; verify account lifecycle.

### M5 — Visual objects — not started

- [ ] Add definition tables, basic diagrams, 2D graphs and chart data editor.
- [ ] Verify editable payloads, keyboard access, serialization, undo and PDF fidelity for every object.

Exit gate: each supported object passes all editing, persistence and export requirements.

### M6 — Advanced Windows vision — not started

- [ ] Add 3D graphs, geometry and expanded math/solver grammar.
- [ ] Add dark mode, custom fonts and remaining settings.
- [ ] Audit all original non-AI requirements; enumerate unresolved decorative shapes and diagram types rather than silently dropping them.

Exit gate: original non-AI coverage audit passes with explicit treatment of remaining scope.

### M7 — Windows release hardening — not started

- [ ] Establish installer/update plan and complete security/license review.
- [ ] Validate accessibility and performance on the reference corpus/hardware.
- [ ] Run recovery drills, complete end-to-end scenarios and inspect exported PDFs.
- [ ] Close all known data-loss blockers and review original V1 requirement coverage.

Exit gate: no known data-loss blocker; full test corpus and PDF inspection pass. The original everything-except-AI/web public V1 boundary requires this gate.

### M8 — Optional AI — deferred

- [ ] Separately approve scope, privacy, provider retention and cost limits.
- [ ] Implement explicit prompts first, with schema validation and stale-response protection.
- [ ] Consider passive detection only after its own explicit approval.

Exit gate: privacy contract, cancellation/staleness safety, accounting and validation demonstrated.

### M9 — Web assessment — deferred

- [ ] Decide read-only versus editing scope.
- [ ] Assess browser shortcuts and local persistence.
- [ ] Approve a separate web specification without assuming desktop feature parity.

Exit gate: separate web specification accepted.

## Current stopping point and next action

**Stopping point:** scoped M1 implementation authorized by the user's request to implement `specs/01-M1-prototype.md`. The starter UI is replaced with a white, wrapping writing canvas, accessible formatting/history buttons, and an explicit unsaved prototype indicator. Tiptap 3.35.2 extensions are pinned in package.json and package-lock.json. `src/editor/extensions.ts` is the schema extension point for later object nodes; ProseMirror owns document state and history. Input and paste transformation rules are disabled. At the first step no accounts, persistence, cloud sync, AI, detectors or structured objects were added. The continuation below adds table/code prototypes only. No `.git` repository is present in this checkout.

**Verified locally (2026-12-08):** `npm run build` passed (TypeScript and Vite); Vite warned about the 557.43 kB minified JS chunk (172.56 kB gzip). `npm ls --depth=0` passed; install audit reported zero vulnerabilities. An inline Node/ProseMirror assertion check passed for text insertion, combined bold/italic marks, formatting undo/redo, paragraph splitting and structured JSON round-trip. Installed shortcut definitions were inspected for Mod+B/I/Z/Y and Shift+Mod+Z. These checks do not establish native keyboard, selection, IME or desktop rendering behavior. No native build/launch was performed in this session.

**Launch and manual acceptance:**

1. Run `npm run tauri dev` from the project root for the desktop app, or `npm run dev` for the browser-only frontend at the Vite URL (normally http://localhost:1420).
2. Confirm the white canvas receives initial focus; type text, press Enter for multiple paragraphs, and paste a long paragraph to check wrapping. Resize the window.
3. Select text with mouse and Shift+arrows. Use Ctrl+B and Ctrl+I (Command on macOS), then the Bold/Italic buttons; check selection formatting and pressed states. Tab to the buttons and activate with Enter/Space.
4. Check Ctrl+Z undo, Ctrl+Y and Ctrl+Shift+Z redo (Command+Shift+Z on macOS), and history buttons. Verify text and formatting are restored.
5. Type `square`, `alpha testing`, a date, `**text**`, and a code fence: they should remain ordinary text with no suggestions or conversion. Exercise IME composition and verify committed text, selection and undo manually.
6. Reload/close and reopen: the canvas intentionally resets. The prototype does not save notes or preserve session undo.

**Continuation implementation (2026-12-08):** `specs/02-M1-prototype-continuation.md` authorizes editable table/code feasibility. Added `src/editor/prototypeObjects.ts` and `src/editor/PrototypeInsertControls.tsx`, imported by the editor/App, plus basic object CSS. Tables use Tiptap TableKit; code uses a plain ProseMirror codeBlock, never executed. Table Tab/Shift+Tab and final-cell row creation use the table extension; custom two-space code indentation/outdent and Ctrl/Command+Enter exit run document transactions. Existing following paragraphs are reused; one UndoRedo extension covers all content. Insert controls are disabled within objects and are temporary tools. Tiptap table/code dependencies are pinned to 3.35.2. Saving remains deferred.

**Continuation automated results:** `npm test` passed seven Happy DOM tests using actual Tiptap keyboard handlers: cell navigation, row creation/undo/redo, exits and paragraph reuse, caret/multiline indentation and outdent, selected-line boundary behavior, shared text/table/code history, inert code rendering and formatting shortcuts. `npm run build` passed; Vite still warns about the approximately 611 kB minified JS chunk (189 kB gzip). Installation audit reported zero vulnerabilities. Tests are retained in `tests/editor.test.mjs`; simulated DOM checks do not prove native focus, IME or WebView rendering. No native build/launch was performed this session.

**User validation:** the continuation spec confirms the first prototype opens, text formatting works and undo/redo work. New table/code behavior, IME and selection boundaries still need user validation. The agreed visual design and contextual selection toolbar remain pending.

**Third continuation — user report (2026-12-08):** `specs/03-M1-prototype-continuation.md` reports undo/redo work but undo eventually stops, and requests column controls. The user did not report a measured undo count or enough steps to establish a reset bug. This is separate from automated findings.

**Third continuation — investigation and implementation:** inspected installed Tiptap/ProseMirror history and React lifecycle source before changing the configuration. Defaults were 100 events and 500 ms grouping; events are groups, not keystrokes. ProseMirror prunes in batches with up to 20 extra events. A 145-separated-event test retained 103 undo events and left the earliest 42 edits after undo exhaustion. No unintended history reset was reproduced: React rerenders, inline option updates and DOM focus/blur retained the editor/document and undo/redo entries; source inspection found no document replacement or manual destruction path. Existing mixed prose/table/code history tests still pass. Made the existing history values explicit without increasing them. Reload/close still ends the unsaved session.

Added `src/editor/prototypeTableActions.ts` and `src/editor/PrototypeTableControls.tsx`, mounted/styled in App/CSS. A labeled fieldset provides insert above/below, insert left/right, and selected-row/column deletion. Controls use native buttons, reactive disabled states and visible help. Execution rechecks selection and minimum dimensions. Deletion is blocked when it would remove every row/column, including range selections; at least one editable cell remains. New structural controls are isolated from adjacent typing in history and preserve deleted content on undo. Existing table keyboard navigation is retained. These remain temporary tools, not the final design or contextual selection toolbar.

**Third continuation — automated verification:** `npm test` passed nine tests before implementation (including the new history investigations), then 16 tests after implementation. Added tests verify each structural action's dimensions, separate undo event, exact content restoration/redo and minimum-row/column guards, plus navigation after rejected deletion. `npm run build` passed; existing Vite bundle warning remains (612.42 kB minified JS / 189.20 kB gzip). Tests run in Happy DOM on Node 24.23.0; native button focus/activation, IME and selection behavior remain unverified. No native launch or new dependencies in this step.

**Fourth continuation — user verification (2026-12-08):** `specs/04-M1-prototype-continuation.md` reports that latest undo behavior and table controls work. This verifies the preceding step separately from automated evidence; equation behavior has not yet been user-validated. Earlier session limitations above remain historical records, not current claims that this feedback is missing.

**Fourth continuation — implementation:** added MathLive 0.111.4 behind `src/editor/equationPrototype.ts` and browser initialization in `src/editor/mathLiveRuntime.ts`. Inline/display atoms store editable LaTeX and IDs. Temporary insert buttons preserve selected/surrounding prose rather than replacing a text range; equations can live in table cells and cannot be inserted into code. Keyboard entry, visible focus, Escape-to-object-selection, Ctrl/Command+Enter-to-text and MathLive move-out routes are implemented. Inputs update ProseMirror attributes; history shortcuts/beforeinput route to the existing 100-event document history, with MathLive's private history reset and its menus disabled. Normal Backspace remains MathLive-owned inside the field; outside, select-then-delete is provisional, with no automatic convert-to-text and no PD-06 approval. Runtime bundles package font CSS, disables dynamic font loading, sounds, computation and URL-opening hooks. No automatic detection, calculator or persistence was added.

**Fourth continuation — automated results:** `npm test` passed 23 tests; `npm run build` and `npm ls --depth=0` passed. Added adapter checks for LaTeX serialization, text/marks, selection/exit commands, shared undo/redo, table interactions, code guards and provisional boundary deletion. Actual MathLive SSR parser rendered a sample fraction/exponent. Build emits 19 local WOFF2 fonts; Vite warns about 1,422.92 kB minified JS (412.79 kB gzip). MathLive install audit reported zero vulnerabilities. Interactive field tests use a simulated field, not real MathLive; they suppress Happy DOM's synchronous selectionchange feedback and do not prove native focus/selection/typing. No native Tauri launch, IME, startup or PDF result was obtained.

**Browser tests: not run**, per the user's explicit instruction to avoid Playwright/Chromium/additional browser installation and use existing checks. Playwright had briefly been installed before that instruction; it and its temporary browser test/configuration files were removed. No additional browser was installed. A sandboxed dev-server attempt could not bind the local port. These limitations leave MathLive compatibility provisional; no final stack decision is claimed.

**Equation follow-up — native user failure (2026-12-08):** the user reports equation buttons appear ineffective, typing loses the caret, repeated clicks delete text and Backspace produces unexpected text placement. This supersedes any assumption of equation usability; the earlier 23 passing tests were simulated-adapter/parser evidence, not native acceptance.

**Equation follow-up — confirmed fix and automated evidence:** reproduced a focus race in a new failing regression: equation insertion chained Tiptap `focus()`, which queues document focus on the next animation frame, then immediately focused MathLive. The queued call stole focus back with the equation selected. Removed that chained focus, made the math-field host explicitly non-contenteditable, stopped adapter input/beforeinput bubbling and prevented mouse-down focus loss on equation insertion buttons. `npm test` now passes 26 tests, including inline/display queued-focus and host/event isolation checks. `npm run build` passes with the existing size warning (1,423.07 kB minified JS / 412.81 kB gzip). No packages/browsers installed; browser tests not run. This fixes a demonstrated defect but does not yet verify resolution of every native symptom.

**Equation mounting follow-up — user retest failure (2026-12-08):** the user typed `before  after`, inserted inline math between the words and reported that `before` disappeared with no box. The previous focus fix did not resolve the complete native problem.

**Confirmed mounting defect and correction:** using the actual installed MathLive custom element in Happy DOM reproduced `Error: Mathfield not mounted` at the detached field's `menuItems` assignment. This interrupted ProseMirror DOM rendering after its document changed, leaving incomplete visible text. Moved menu configuration to MathLive's mount event. Also corrected the prior host guard: MathLive treats host `contenteditable="false"` as disabled editing. The field host is editable again, while its outer document wrapper remains noneditable and adapter input events remain isolated. The prior deferred-focus correction is retained.

**Mounting follow-up — verification:** `npm test` passed 27 tests, including a new isolated-process fixture loading the actual MathLive browser component in Happy DOM. It checks inline/display mount, menus, editability, programmatic math insert/delete input transactions, surrounding text in both JSON and DOM, and undo/redo restoration. This is stronger lifecycle evidence than the earlier field test double, but not a native/browser test; its FontFaceSet readiness is shimmed. Sandbox subprocess execution initially returned EPERM; an approved rerun of the existing suite passed. `npm run build` passed with the existing size warning (1,423.15 kB minified JS / 412.85 kB gzip). No packages/browsers installed. Browser tests not run; no native launch or visual/IME/physical-keyboard result claimed.

**Next action:** restart the Tauri dev process after copying any prototype text to retain, then follow [04b-M1-equation-mount-fix-report.md](reports/04b-M1-equation-mount-fix-report.md): insert between `before  after`, confirm both words and box, type/backspace inside math, exit and undo/redo, then repeat display/cell equations. Record native results before accepting MathLive. Broader native selection/IME, startup, PDF, final design and contextual toolbar remain pending; M1 stays open.

For each future session, record the checkout/repository and relevant commit, exact tests run, result and remaining risk. If sources conflict, retain both accounts and explain which evidence supports the current status. Do not mark a milestone complete merely because its dependencies are installed.

## Update log

Historical rows below reconstruct chat evidence; they are not claims that this checklist existed on those dates. Original specification date is recorded as printed. Chat dates use Asia/Beirut.

| Date | Work / evidence | Result and remaining work |
|---|---|---|
| 2026-12-02 (specification date) | Proposed technical baseline prepared, according to its header | PD-01–18 and M0–M9 documented; approvals not implied. |
| 2026-12-04 | Initial WSL/tool/dependency diagnostics pasted in referenced chat | Missing Rust/Tauri/GitHub tooling identified; setup instructions provided. |
| 2026-12-06 | Updated tool versions/auth output; user confirmed xeyes | Environment and WSLg usable. |
| 2026-12-07 | Tauri diagnostics, Linux launch/build confirmation, GitHub creation/push and run outputs | Linux and Windows build path demonstrated; Windows launch confirmed. macOS jobs failed before compilation; installer tests and workflow warning follow-up pending. |
| 2026-12-08 | Read both local specifications and relevant historical chat turns; created PROJECT_PROGRESS.md in MyPad folder | Kept verified local facts, historical evidence and proposals distinct. PD approvals remain pending; no product code, remote changes or tests executed. |
| 2026-12-08 | Implemented the scoped M1 text prototype at `/home/lenovo/Projects/key-strokes`; user authorized `specs/01-M1-prototype.md`; recorded PD-02 approval | Build and transaction smoke check passed; bundle warning recorded. Native UI, IME, object boundaries, startup and PDF gates remain unverified. M1 remains open. |
| 2026-12-08 | Implemented scoped M1 continuation: temporary table/code controls and shared document keyboard/history behavior | Seven automated editor tests and production build passed. Recorded first-prototype user verification separately. New native behavior, equations, IME, boundaries, startup, PDF and final design/toolbar remain pending; M1 open. |
| 2026-12-08 | Investigated reported undo limit before changes; added temporary guarded row/column controls | Existing bounded history/grouping reproduced; no unintended reset found in tested paths. 16 tests and build pass; native controls/user sequence still pending. Final design/toolbar and M1 gates remain open. |

| 2026-12-08 | Implemented editable MathLive equation prototype; recorded user confirmation of preceding undo/table work | 23 automated adapter/parser/editor tests, build and dependency check passed. Browser tests not run by user instruction; Playwright removed. Native math focus/selection/IME/history and startup/PDF remain pending. M1 and final design/toolbar stay open. |

| 2026-12-08 | User reported broken native equation insertion/caret/text behavior; reproduced and fixed queued document-focus theft | New regression failed before the fix; 26 tests and build pass afterward. Added host/event and button-selection guards. Browser tests not run; native retest required. M1 and equation stack acceptance remain open. |

| 2026-12-08 | Native retest still failed; reproduced actual MathLive pre-mount menu exception and corrected host editability | Moved mount-only configuration to mount event. 27 tests including actual-component lifecycle fixture and build pass. Browser tests not run; native retest still required; M1 open. |

Future entry template: `YYYY-MM-DD | work and source/commit | verification result, decision changes, remaining work and next action`.
