# Key Strokes — Product and Technical Specification

Version: 0.1 proposed baseline  
Prepared: 2 December 2026  
Status: specification for review; no application implementation authorized or performed.

## 1. Authority, sources and terminology

This document consolidates the original `My Pad Reqs.md` (56 numbered requirements, with number 12 used twice) and the preceding review in the “New project idea” conversation. The original attachment was retrieved from that conversation; its historical `/mnt/data/My Pad Reqs.md` path is not available in this Windows workspace. A byte-for-byte copy is supplied separately as `My Pad Reqs.original.md`. Neither the attachment nor the preserved copy is edited by this specification.

**Original intent** identifies a requirement already present in the source. **Proposed decision (PD)** identifies a recommended resolution, addition or change. Proposed decisions are not recorded as user approvals. Behavioral rules below describe the proposed baseline; they become binding only when adopted. No omission from a milestone deletes the feature from the long-term vision.

A **notebook** contains **notepads**; “note”, “pad” and “notepad” refer to the same document. A notepad contains ordered **sections**, each containing **blocks**. Blocks contain rich text, inline objects or structured content. A **suggestion** is a temporary preview and is not document content until accepted.

Product principle: **Type naturally. Let your notes take shape.** Keyboard-first writing, optional transformations and editable results must remain useful with AI disabled.

## 2. Decision register: contradictions and ambiguities

| ID | Original intent / ambiguity | Proposed decision and reason |
|---|---|---|
| PD-01 | Account mandatory, but guest mode exists | Permit a local guest workspace with one notepad. An account is required for sync and cloud AI. Upgrade migrates the guest note after explicit confirmation; never deletes it on a failed login. Guest AI is disabled initially rather than promising an undefined free allowance. |
| PD-02 | Save/upload every 10 minutes | Separate rapid durable local saving from network sync; see §9. Ten minutes is too much potential loss. |
| PD-03 | Online device wins over offline edits | Never silently discard either branch. Use revision checks, advisory editing leases and conflict copies. In-app resolution requires no extra email/WhatsApp verification. |
| PD-04 | Tab accepts, indents and navigates objects | A single context dispatcher gives the focused component priority. Suggestions consume Tab only in ordinary document editing; see §4. |
| PD-05 | Optional titles automatically become first five words | Persist an optional user title; derive the first-five-word preview separately. A preview is not inserted into note content. |
| PD-06 | Backspace converts equations to text | Backspace edits normally inside math. At an object boundary it selects, then deletes. Convert to text is an explicit command; undo reverses conversion. |
| PD-07 | Imports prohibited, chart/image file inputs permitted | Prohibit general document import. Permit image insertion and CSV/TSV chart-data ingestion as narrow exceptions. Recovery backups are a separate exception. |
| PD-08 | No exports except PDF; data hidden in app files | PDF is the only user document export initially. Permit recovery backup/restore; store data in the OS application-data directory. Hidden paths are not security. |
| PD-09 | AI prompting deferred; passive AI unclear | Defer all cloud AI, including passive detection, from the first usable milestone. Design extension points now. Offline algorithmic detection remains core. |
| PD-10 | Everything except prompting/web in V1 | Deliver gated internal milestones. Recommend a smaller first usable build; retain a full Windows release gate covering advanced objects before calling the original vision complete. |
| PD-11 | Keywords such as search, square and alpha trigger features | Use explicit commands or constrained patterns; ordinary prose never triggers UI or conversions merely because it contains these words. |
| PD-12 | Perfect instantaneous detection | Replace impossible guarantees with measurable latency and precision targets, safe rejection and no silent semantic replacement. |
| PD-13 | Restricted notebook characters prevent injection | Accept Unicode names; trim, limit length and reject control characters. Use parameterized storage and safe rendering. Names are data. |
| PD-14 | Windows-key shortcuts | Use Ctrl+Shift+Space for navigation and Ctrl+N for a notepad. Keep configurable alternatives; do not depend on OS-reserved combinations. |
| PD-15 | No headings, but enlarged/bold text acts as headings | No automatic heading detection. Allow optional semantic heading style through formatting for accessibility and PDF structure. Section titles remain distinct. |
| PD-16 | No version history or restore | Keep session-only undo. Add bounded automatic recovery snapshots and trash as safety infrastructure, without exposing a general version-history product. |
| PD-17 | Infinite notepad carousel | Wrap visual navigation only; never duplicate identities. Stop at ends for notebooks. With zero/one item, no wrapping animation. Search provides direct access at scale. |
| PD-18 | Fullscreen default | Start maximized, retain standard window controls; true fullscreen is opt-in. Respect the last window state and reduced-motion preference. |

## 3. Workspace, navigation and appearance

**Original intent:** open directly into the last edited notepad, restore the cursor, use a top-attached notch, horizontal notebook/notepad carousels, a plus button and settings gear, and a clean canvas. White theme first; dark gray later. No home page.

**Proposed decisions:**

- Restore per-notepad selection and scroll anchor by stable block ID, with a nearest-valid fallback after deletion. A splash is shown only if loading requires it; it must not impose a delay. New users receive a skippable, resumable tutorial.
- The notch shows notebook name and color. Truncate long names with a tooltip; any marquee stops under reduced motion. Expanded content targets 60% of window width but adapts to narrow windows and zoom.
- Opening navigation initially shows notepads in the current notebook. Back opens notebooks; selecting a notebook opens its pads; selecting a pad closes navigation. Escape backs out one level and restores editor focus.
- Cards show a fixed-size title, modification date and clipped preview. Keyboard arrows move focus, Enter selects, and Home/End reach bounds. A new-item control is always keyboard reachable.
- Notebook creation assigns an unused color from a 24-color palette until exhausted, then chooses among the least-used colors. Color is never the only identifier. Names are 1–120 Unicode characters after trimming; duplicate names are allowed because IDs identify records.
- Rename, recolor, reorder and delete are available from an accessible context menu. Moving a notepad preserves its ID, contents and cursor state, then opens the destination notebook. Duplication, absent from the detailed source behavior, is deferred.
- Deletion goes to trash for 30 days. Notebook deletion lists the number of affected pads. Permanent deletion and resetting local data require explicit confirmation. Deleting an account must separately explain local-copy retention and cloud deletion.
- One empty section always remains. Alt+S inserts a section after the current one and focuses its title. Enter skips the title. Up/down controls and keyboard commands reorder sections. Controls appear on hover or keyboard focus.
- Merge is an explicit operation on adjacent sections: retain first section ID/title, append second content without reformatting, record second title as text if nonempty and different, and remove the second section atomically. Split at a block boundary creates a new untitled section. Undo restores both.
- Default body text is left-aligned and wraps; accessible system sans-serif is the initial font. Custom fonts and theme-specific typography settings are later features and must not block document opening when a font is absent.

## 4. Keyboard interaction contract

**PD-04 detailed priority:** every key event has one owner. The dispatcher evaluates the following contexts from highest to lowest and stops once handled. During IME composition, text/composition keys are left to the input method; detectors and structural shortcuts wait for composition completion. OS and assistive-technology shortcuts remain available.

| Priority | Context | Tab / Shift+Tab | Enter | Escape |
|---|---|---|---|---|
| 1 | Modal dialog or search | Next/previous control; search Tab opens highlighted result | Activate focused action/result | Cancel/close; restore prior focus |
| 2 | Formatting sub-editor (size/color) | Navigate controls | Commit preview and return to toolbar | Revert current uncommitted preview; return to toolbar |
| 3 | Explicitly focused formatting toolbar | Navigate tools | Activate tool | Close toolbar, preserve selection |
| 4 | Active structured-object editor | Object-specific next/previous field | Object-specific edit/commit | Exit editing to object selection |
| 5 | Navigation carousel / context menu | Navigate controls | Select | Back one level/close |
| 6 | Ordinary editor with eligible suggestion | Tab reveals or accepts newest valid suggestion; Shift+Tab never accepts | Normal paragraph/list behavior | Reject newest valid suggestion |
| 7 | Ordinary editor without eligible suggestion | Indent/outdent list; otherwise insert/remove a configured text indent | Paragraph; empty list item exits list | Dismiss selection toolbar, then clear object selection on a later press |

The selection toolbar's appearance alone does not transfer focus. Ctrl+1 through Ctrl+6 activate bold, italic, underline, font size, color and highlight only while a text selection and its toolbar exist. Plain digits replace selected text normally. Ctrl+B/I/U remain standard direct formatting. Size/color/highlight preview is temporary until Enter; each committed adjustment is undoable.

| Command | Proposed default |
|---|---|
| Notebook/notepad navigation | Ctrl+Shift+Space |
| New notepad in current notebook | Ctrl+N |
| New section | Alt+S |
| Global search / current-pad search | Ctrl+K / Ctrl+F |
| Flush local save and request sync | Ctrl+S |
| Undo / redo | Ctrl+Z / Ctrl+Y; Ctrl+Shift+Z also redo |
| Explicitly focus selection toolbar | Alt+F10 |
| Move focus out of embedded editor | Ctrl+Enter commits and exits; Escape exits without deleting content |

**Object boundaries:** an adjacent arrow first selects a block object; Enter enters editing; the opposite arrow moves past it. Inline math uses left/right to enter and leave at boundaries, with visible focus. Embedded editors must implement the same escape route. Backspace next to an object selects it; another Backspace deletes it as one undoable transaction. Inside fields it deletes characters normally.

Tables: Tab/Shift+Tab move between cells, never accept global suggestions. Tab at the final cell inserts a row; Ctrl+Enter exits after the table. Arrows move within text first and cross cell boundaries only at an edge. Row/column insertion, deletion and resizing have labeled controls and keyboard menu actions. Deleting a nonempty row/column is undoable.

Code: Tab indents, Shift+Tab outdents, Enter maintains indentation. A line containing only closing triple backticks exits the code block when Enter is pressed and removes the delimiter. Ctrl+Enter always exits. Outside code, Enter after a standalone opening fence creates a code block. Accept both standard backticks-plus-language and the source's language-before-backticks syntax.

Graphs/diagrams: Enter opens an inspector; fields use ordinary form navigation. Arrow keys move a selected diagram node, not the document caret; Escape returns to object selection. Ctrl+drag rotates 3D views, with equivalent labeled rotate controls for keyboard access. Document blocks cannot be freely dragged; internal diagram nodes can be repositioned.

Shortcut settings show conflicts by context, reject duplicate bindings in the same context, and retain an accessible reset-to-defaults command. Every mouse operation needs a keyboard path.

## 5. Detection, suggestions and computation

**Proposed classification:** deterministic input rules handle explicit syntax; parsers recognize strong patterns; specialized engines compute; optional AI interprets meaning later. No local “small AI” dependency is assumed.

| Input/category | Proposed behavior |
|---|---|
| Start-of-line `- `, `1. `, `A) `, `[] ` or `[ ] `, `> ` | Reversible local list/checklist/quote input rule after the delimiter space |
| Standalone `---` followed by Enter; opening code fence | Reversible divider/code input rule |
| Completed URL | Link mark; never fetch automatically |
| `x + y = z`, fractions, roots, sums, integrals, matrices, vectors | Parse an exact candidate range and suggest editable math; a lone operator is insufficient |
| `alpha testing`, `Windows 11`, a date or ordinary slash | No Greek, chemistry or math conversion |
| Greek/set/logic terms and units | Recognize inside math context or an explicit math command; not arbitrary prose |
| `H2SO4`; balanced chemical-reaction syntax | Validated chemical-format preview; no claim of chemical feasibility |
| Standalone `table` / `table R by C` | Suggest 2 rows × 3 columns / exactly R rows × C columns, excluding any optional header |
| Explicit labeled chain `A -> B -> C` | Suggest diagram only on a standalone line; chemical parser wins for validated chemical reactions |
| Standalone graph/chart/shape command | Suggest an object with visible configuration; bare words inside sentences do nothing |
| Repeated `Term: definition` lines | Offer definition table only for at least three consecutive nonempty pairs; never add facts |
| Paragraph meaning, inferred comparisons or diagrams | Deferred opt-in AI suggestions |

Use line-start `/table`, `/graph`, `/shape`, `/chart`, `/image` and `/search` as explicit local commands; retain constrained standalone source keywords as aliases. Slash elsewhere is text or math division. Unknown slash commands remain text when AI is disabled. Future `/ai prompt` is submitted explicitly with Ctrl+Enter; Enter adds a prompt line until submission. Typing over a selection does not implicitly attach it to AI.

Detectors run only on changed eligible text after composition: simple rules on delimiter, parsers after a 300 ms idle debounce or line completion. Exclude code, URLs and existing structured objects from unrelated detectors. Specific valid grammars outrank generic math; one target range cannot have competing active previews. Prefer the narrower source-preserving candidate. These are proposed tunable defaults.

Each suggestion records ID, notepad/section/block IDs, mapped start/end anchors, source hash, source revision, detector/version, proposed payload, creation order and state. The lifecycle is candidate → validated → pending → revealed → accepted/rejected/invalidated. Revalidate source hash, range and schema inside the acceptance transaction. Unrelated edits may map anchors; overlapping edits invalidate immediately. A stale AI response is discarded.

Pending suggestions form a LIFO stack, deduplicated by source and transformation. Off-screen Tab scrolls to the latest valid candidate without mutation and stores a return anchor; a second deliberate Tab accepts only if still valid and visible. Escape rejects it. After handling it, restore the previous writing position when the user came from elsewhere, using a mapped fallback. No earlier suggestion is accepted by the same key event. Switching pads or closing discards pending work. Rejection suppresses the same transformation until that source changes. Cap the transient stack at 20, discarding oldest previews without touching text.

Acceptance replaces only the recorded range and preserves surrounding inline text. It is one undo transaction including content, object payload, source provenance and selection. Undo restores original text; redo restores the accepted object without a network request.

Calculator: recognize a valid numeric expression with trailing `=` and offer an appended result. Never evaluate arbitrary code. A symbolic solve requires an explicit target variable, domain and supported grammar; ambiguous/multivalued solutions must display all supported solutions and assumptions. Unsupported problems leave content intact and show an optional explanation. Apply time, memory and expression-depth budgets; computations run off the UI thread.

## 6. Internal document and structured-object architecture

**Proposed architecture:** a versioned typed document tree is authoritative. HTML, screenshots, Markdown and renderer DOM are derived views, never the source of truth. Use stable UUIDs for workspace entities, sections, blocks, object subentities and assets. Ordinals define order; timestamps alone never resolve conflicts.

| Entity | Core persisted fields |
|---|---|
| Workspace | ID, optional account association, settings schema version |
| Notebook | ID, name, color token, order, revision, timestamps, trash state |
| Notepad | ID, notebook ID, title, schema version, revision, ordered sections, timestamps |
| Section | ID, optional user title, ordered blocks |
| Text block | ID, type, rich inline spans/marks and inline object nodes |
| Object node | ID, type, payload schema version, typed payload, alignment, accessible description, optional original source |
| Asset | ID, content hash, MIME, size, relative managed path, dimensions |
| Device view state | Device ID, pad ID, selection anchors, scroll anchor, window state; not shared content |
| Sync record | Entity ID, base remote revision, local revision, pending operation ID, tombstone/conflict state |

Text supports marks for bold/italic/underline/size/color/highlight/link and optional semantic heading style. Lists retain ordered-list marker convention and nesting. Sections cannot nest. A section must have at least one editable text block. Referential validation prevents orphaned assets and dangling chart references.

| Object | Authoritative payload and editing boundaries |
|---|---|
| Equation | Restricted normalized math syntax (LaTeX source) plus original input; parsed AST is a validated cache. Mathfield edits serialize back into the restricted syntax. Inline/display mode and alignment are separate attributes. |
| Calculation | Expression, variable/domain assumptions, engine version and result representation; changed input invalidates result. |
| Code | Language or plain-text mode, source string, editor options; never executable in this app. |
| Table | Stable row/column/cell IDs, dimensions, cell rich text, header flags and widths; no spreadsheet formulas initially. |
| Diagram | Stable node/edge IDs, labels, node kinds, coordinates, connection endpoints and layout settings; no executable HTML labels. |
| 2D graph | Validated expression list, visibility/colors, domain, axis settings and viewport. |
| 3D graph | Restricted z=f(x,y) surfaces initially, domain, axes, camera and visibility; parametric/implicit forms deferred. |
| Geometry | Typed primitives, coordinates, units, labels and explicit constraints; reject inconsistent constraints without changing the object. |
| Chart | Typed columns/rows, chart kind, field mappings, title, legend and options; owns a copy of data initially. |
| Image | Managed asset ID, dimensions, alt text and alignment; no external hotlink required. |

Each object module supplies schema/migrations, validator, detector where relevant, editor, renderer, keyboard adapter, text fallback, clipboard serializer and PDF renderer. Unknown future types open as a preserved read-only placeholder with a fallback; saving must not strip their payloads. Migrations are transactional and backed up before replacing older storage. Failed migrations leave the original database intact.

Use a single command/transaction pipeline for typing, formatting, section operations, object edits, suggestion acceptance and undo. Embedded math/code editors cannot maintain an independent conflicting undo history: route changes through the document transaction adapter, grouping continuous typing but separating structural actions. Derived caches, search indexes and viewport changes are not undoable content edits.

Copy uses a versioned custom Key Strokes clipboard format plus sanitized HTML and plain text. Same-app paste preserves supported objects with fresh IDs and remapped references. External HTML is sanitized; readable tables become tables; unsupported diagrams become text or an explicitly inserted image. Never promise arbitrary Word-object reconstruction. Paste never runs scripts, macros or code, and does not automatically accept semantic suggestions.

## 7. Object feature boundaries

**Proposed decisions:** initial diagrams support labeled rectangles, rounded rectangles, diamonds and directed connectors; add/remove/connect/edit nodes through inspector actions, with automatic layout as an optional command. “Build diagrams on the spot” is replaced by this testable minimum.

2D graphs support multiple explicit y=f(x) functions, show/hide controls, pan/zoom, labels and discontinuity-aware sampling. 3D surfaces add bounded rotation and reset-view controls. Geometry starts with circle, triangle, rectangle and polygon in 2D, then cube and cone in 3D; decorative cloud/heart shapes are later drawing primitives rather than mathematical constraint solvers. A shape name alone on a command line previews defaults; explicit valid measurements override them and display units.

Charts cover bar, line, pie, histogram, box plot and scatter. Configuration uses a spreadsheet-like data editor. Reject mixed invalid numeric values with row/cell errors; pie values must be nonnegative with positive total, scatter requires paired numeric columns, histogram requires numeric observations and bin settings, and box plots expose the quartile convention. Missing values have an explicit skip policy. CSV/TSV imports preview encoding, delimiter and column types before insertion and never execute formula-like cell contents.

PDF export renders from a frozen document revision with embedded/resolved fonts, selectable text where possible, repeated table headers, explicit page breaks and deterministic object sizing. Split long tables; keep equations and small diagrams together; scale or use landscape pages for oversized objects with a preview warning. Never silently clip. Dark theme exports to a legible light print style by default. Preview and export must match.

## 8. Proposed technology stack and selection gates

These are recommendations, not installed dependencies or final procurement decisions. Pin exact versions and review licenses/security during implementation. Official sources checked on 2 December 2026 are linked below. Framework capabilities do not prove the complete editor will meet the proposed targets.

| Layer | Proposed choice | Purpose and gate |
|---|---|---|
| Desktop | Tauri 2, Rust core, Windows WebView2 | Native storage/window services with a web UI. Prototype offline installer, startup, print/PDF and embedded-editor behavior before committing. Electron is the fallback if WebView integration blocks required behavior. |
| UI | TypeScript, React, Vite | Typed product UI and reusable object inspectors; document engine owns content state rather than React rerenders on each keystroke. |
| Document editor | Tiptap open-source core / ProseMirror | Schema, transactions and custom node views; prove nested selection, math/code boundaries and unified undo. Do not assume paid extensions are required. |
| Math | MathLive mathfield behind an adapter | Structured keyboard math editing. Computation is a separate engine adapter; evaluate Cortex Compute Engine against the supported grammar and solver tests before selecting it. |
| Code | CodeMirror 6 candidate | Embedded editing without code execution; prototype focus and shared undo. |
| Local persistence | SQLite in Rust, WAL and appropriate durability settings | Transactional snapshots/outbox and full-text search. Backup through SQLite's supported backup mechanism, never by copying a live DB alone. |
| Objects | Typed data plus SVG/Canvas; evaluate dedicated chart/3D libraries later | Keep payloads independent of renderer vendors. No graph engine is accepted until keyboard access, export and resource limits pass. |
| Cloud | Managed authentication + PostgreSQL candidate, private asset storage, authenticated revision API | Provider selection deferred until costs, verified-email OTP/password behavior, deletion and regional/privacy requirements are evaluated. Use server-side authorization; never embed privileged keys. |
| AI, later | Server-side provider adapter | Scoped requests, cancellation, schema validation and usage accounting; never ship provider secrets in the client. |
| Verification | Unit/property tests for parsers and transactions; integration and desktop end-to-end tests | Concentrate on data loss, keyboard routing, selection, migration, conflict recovery and object fidelity. |

The Tauri core owns the database, filesystem and network credentials through narrow validated commands. UI workers handle parsing and bounded calculations; expensive graph rendering is isolated/lazy. Start with revision-based sync, not collaborative CRDT editing: simultaneous live coauthoring is outside scope. Preserve a command boundary so collaboration can be reconsidered without claiming it is free to add.

Official references: [Tauri process model](https://v2.tauri.app/concept/process-model/), [Tiptap custom node views](https://tiptap.dev/docs/editor/extensions/custom-extensions/node-views), [ProseMirror guide](https://prosemirror.net/docs/guide/), [MathLive getting started](https://mathlive.io/mathlive/guides/getting-started/), [SQLite WAL](https://www.sqlite.org/wal.html). These sources support the architecture candidates; the choice and integration plan above are proposed engineering judgments.

## 9. Persistence, offline operation, sync and recovery

**PD-02:** buffer edits immediately in memory, commit locally after 500 ms idle, and impose a maximum two-second dirty interval during continuous typing. Flush on Ctrl+S, pad switch and orderly close. “Saved” appears only after successful durable commit. A disk-full/write failure leaves an explicit unsaved state and offers retry/recovery; never claim success. Abrupt power loss can still lose uncommitted edits; the two-second window is a target, not a guarantee against hardware failure.

Store each content mutation and sync-outbox entry atomically. The cloud is never on the typing or local-save path. Request sync after 60 seconds while dirty, on Ctrl+S, pad switch, reconnect and best-effort shutdown. Do not hold application closure indefinitely for network upload. Show separate local-save and sync states. Connectivity means network availability, not specifically Wi-Fi.

**PD-03 sync protocol:** send an idempotency key and expected base remote revision. The server conditionally commits and returns a new revision; an acknowledgement clears the outbox only for that exact operation. Retry transient failures with bounded exponential backoff. Authenticate and authorize every notebook/pad/asset operation. Upload required assets before publishing references.

An online editing lease is advisory, expires and renews, and warns other devices; offline edits remain possible. A revision mismatch preserves local and remote branches as a conflict group. Default action is keep both, with distinct labels and original provenance. Choosing either branch retains the other in recovery storage until retention expires. Explicit delete tombstones participate in conflicts; an edited offline pad is not silently destroyed by a remote deletion. Notebook metadata conflicts also need revision checks. Downloaded state is validated and committed transactionally before replacing the displayed revision.

**PD-16 recovery:** retain bounded rolling recovery snapshots (proposed seven daily snapshots), rotate only after a successful new backup, and test restore integrity. Backup/restore is not general document import/export. Session undo resets on app exit; recovery data survives. Log out removes tokens and stops sync, with an explicit choice to retain or remove local account data. Never delete the only unsynced copy without a clear destructive confirmation.

## 10. AI boundaries, settings and privacy

**Original intent:** only explicitly referenced information within the current section is sent to AI, with no conversation memory. Prompting and web are postponed.

**Proposed decision:** requests contain the prompt plus references resolved by stable IDs/ranges in that same section. The client constructs this allowlisted payload; the service rejects cross-section references. A preview identifies what will leave the device. No automatic notebook-wide retrieval. Passive AI, if later enabled, is separately opt-in per scope; it must disclose that eligible current-section text is sent and cannot silently override reference-only privacy. No passive cloud analysis is enabled under this baseline.

AI returns a validated proposal, never direct document writes. Treat generated content as untrusted data. Formatting/transformation preserves supplied meaning; factual additions and explanations require an explicit generation request and stay visibly labeled in preview. Source edits, section switches or cancellation invalidate in-flight responses. No retained cross-request chat memory. Provider retention, usage limits and billing must be settled before enabling cloud AI.

Settings retain the source's profile, notes, notebooks, general, shortcuts, terms and about categories. Offer restore-defaults and conflict-aware shortcut editing. Custom fonts, startup-at-login, dark mode and future plans are separate milestones. Credentials belong in OS credential storage; application-data paths are not encryption. Sanitize pasted/generated content, validate file types and sizes, and redact note text from diagnostics by default. Do not claim end-to-end encryption without a separate design.

Local search indexes notebooks, pad titles and plain-text projections of blocks; current-pad search highlights matches. Rank exact titles, title prefixes, then body matches, with recent use as a tie-breaker. Opening a match navigates to its stable anchor. Exclude trashed content by default. Search never sends note text online.

## 11. Quality targets and acceptance examples

All numbers below are **proposed targets**, measured on a documented reference Windows laptop and representative corpus; they are not performance claims. Set the hardware baseline before implementation.

| Area | Initial acceptance target |
|---|---|
| Typing | p95 input-to-visible response under 50 ms with a 100,000-character pad |
| Startup | Warm usable editor within 1 second; cold within 3 seconds, excluding installation/migration |
| Detection | Changed-line deterministic parsing p95 under 100 ms; no full-pad parse per keystroke |
| Precision | At least 99% accepted-candidate precision on a curated positive/negative corpus; report recall separately and expand corpus from false positives |
| Save | Local commit p95 under 200 ms after scheduling on reference storage; clearly expose failures |
| Search | p95 under 300 ms on 1,000 pads totaling 10 million text characters |
| Large objects | Enforce configurable resource budgets and show validation errors without freezing the editor |

Proposed safety ceilings are 200×50 editable table cells, 100,000 imported chart rows, 20 MB per image and ten-second computation timeouts, with lower interactive-render sampling budgets. They are technical guards, not subscription limits; validate and revise them during profiling. The original “no limits yet” cannot mean unbounded memory allocation.

Required acceptance scenarios:

1. Type prose containing “square”, “alpha testing” and a date: no conversion or search popup.
2. Accept math inside a paragraph: surrounding text survives; one undo restores the exact original range.
3. Edit a candidate's source before Tab: stale content is never inserted.
4. Press Tab inside a table while a global suggestion exists: move cells; do not accept it.
5. Press Tab for an off-screen candidate: reveal only; another Tab is required after validation.
6. Cancel a live color preview: original formatting returns; closing toolbar leaves text selected.
7. Crash during ordinary typing: reopen the last committed valid state with unsynced operations intact.
8. Edit the same pad offline on two devices: reconnect preserves both branches, including deletion conflicts.
9. Copy an equation and chart between pads: fresh IDs, preserved editable payloads, valid references.
10. Open a document containing an unknown object version: preserve it and permit safe read-only display.
11. Export a long table and oversized graph: readable PDF with no silently clipped content.
12. Navigate with keyboard, screen reader and IME: no focus trap, lost composition or hidden acceptance.

## 12. Development milestones and release gates

These are proposed dependency gates, not time estimates or authorization to start development. Complete each exit criterion before expanding scope.

| Milestone | Deliverable | Exit gate |
|---|---|---|
| M0 — specification adoption | Decide PD register, supported math grammar, object boundaries and reference hardware | Product owner accepts baseline and explicitly authorizes implementation; no coding is part of this document task |
| M1 — editor feasibility | Disposable focus/selection/undo prototypes, Tauri startup and PDF feasibility | Math/code/table navigation, IME, shared undo and print route demonstrated; stack decision recorded |
| M2 — durable offline core | Guest workspace, notebooks/pads/sections, notch, text formatting, search, SQLite saves, recovery | Crash/write-failure/migration tests pass; original text survives save/reopen; keyboard navigation complete |
| M3 — first usable private build | Suggestion lifecycle, lists, code, equations, numeric calculator, tables, links, images, PDF | §11 scenarios relevant to offline features pass; false-positive corpus and latency targets assessed |
| M4 — accounts and sync | Verified email/password/OTP via selected provider, guest migration, outbox, leases, conflicts, trash | Two-device/offline/deletion/retry tests preserve data; account deletion and logout behavior verified |
| M5 — visual objects | Definition tables, basic diagrams, 2D graphs, charts/data editor | All payloads editable, keyboard accessible, serializable, undoable and exportable |
| M6 — advanced Windows vision | 3D graphs, geometry, expanded math/solver grammar, dark mode, custom fonts, remaining settings | Original non-AI feature coverage audit passes; unresolved decorative shapes/diagram types explicitly enumerated |
| M7 — Windows release hardening | Installer/update plan, security/license review, accessibility, performance, recovery drills | No known data-loss blocker; full end-to-end corpus and PDF inspection pass |
| M8 — optional AI | Explicit prompts first, then separately approved passive detection | Scope/privacy contract, stale-response safety, cost limits and schema validation demonstrated |
| M9 — web assessment | Decide read-only versus editing, browser shortcuts and local persistence | Separate web specification approved; no implied feature parity |

M3 is the recommended first usable build, not fulfillment of the source's “everything except AI/web” V1. If that original public-release boundary is retained, public V1 must wait through M7 and a requirement coverage review. AI and web remain postponed in both cases.

## 13. Source coverage and remaining approvals

Source numbering below preserves the duplicated 12 rather than silently renumbering the original.

| Original requirements | Coverage |
|---|---|
| 1 account; 2 startup; 3–6 notebooks/carousels/pads | §§2–3, 9–10 |
| 7 sections; 8 text; 9–10 selection/toolbar | §§3–4, 6 |
| 11 algorithms; first 12 AI detection; second 12 suggestion bar; 13 stack | §§5, 10–11 |
| 14–16 prompts/selection/preview; 17 undo | §§4–6, 10 |
| 18 equations; 19 calculator; 20 code; 21 tables | §§4–8 |
| 22 diagrams; 23–24 graphs; 25 geometry; 26 charts; 27 definitions | §§5–8, 12 |
| 28 lists; 29 headings; 30 quotes/images/links | §§2, 4–7 |
| 31–33 object selection/editing/movement; 34 clipboard | §§4, 6–7 |
| 35–37 AI output/memory/mistakes; 38–39 keyboard/mouse | §§4–6, 10 |
| 40–43 save/offline/sync/history | §9 |
| 44 search; 45 PDF; 46 import/storage | §§2, 6–10 |
| 47 appearance; 48 settings; 49 status | §§3, 9–10 |
| 50 performance; 51 privacy; 52 limits | §§10–11 |
| 53 account/home; 54 Windows; 55 web; 56 V1 | §§2–3, 10, 12 |

Recommended next review order: adopt the safety and keyboard decisions first; agree on M3 versus full M7 public-release scope; validate the math/diagram/geometry minimum; then authorize M1 independently. Exact cloud vendor, renderer libraries, subscription plans, legal text, provider retention, production support matrix and delivery dates remain intentionally unapproved. None blocks review of this specification, and none is silently treated as decided.
