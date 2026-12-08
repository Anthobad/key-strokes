# M1 continuation — editable equation feasibility

Date: 2026-12-08 (Asia/Beirut)  
Scope: [04-M1-prototype-continuation.md](../specs/04-M1-prototype-continuation.md)  
Status: prototype implemented; MathLive native compatibility remains provisional. M1 is open.

## User verification

The continuation specification reports that the latest undo behavior and table controls work. This is user verification of the preceding step, separate from the automated checks below. It does not validate the newly added equations.

## Implementation

Added MathLive **0.111.4**, pinned in the package files, behind a ProseMirror node-view adapter. Temporary controls insert inline or display equations. Both store editable `latex` source and an ID in document JSON; neither stores an image. MathLive supplies interactive rendering and editing; document content and undo remain owned by ProseMirror.

Inline insertion retains prose and marks on both sides. Display insertion splits a paragraph around the insertion position and retains its text. If a text range is selected, insertion occurs at the range's end without deleting the selected text; the new equation becomes the selected object. Insertion is disabled in code blocks and for non-text selections. Equations can be inserted into table-cell paragraphs.

The adapter handles:

- Keyboard selection of adjacent inline equations with arrows, followed by Enter to edit. Equation wrappers also provide a Tab-reachable focus target and Enter-to-edit path, including display equations.
- Visible object selection and focus outlines, field labels and exit instructions.
- Escape returning to document object selection without discarding committed edits. Enter re-enters editing.
- Ctrl+Enter or Command+Enter exiting to text. Inline equations return to the surrounding paragraph; display equations reuse an adjacent paragraph or create an editable paragraph when needed.
- MathLive `move-out` events returning to document text at the corresponding boundary. Native arrow/Tab behavior still requires manual validation.
- Input events updating only the current equation's LaTeX attribute through document transactions. Programmatic updates use silent `setValue` calls and preserve/clamp the field selection to valid offsets.
- Ctrl/Command+Z, Ctrl+Y and Ctrl/Command+Shift+Z routing to document undo/redo. `beforeinput` history events are intercepted as well. MathLive's private undo stack is reset on focus, edits and document-driven updates; its menu is disabled. No separate content-history UI is exposed.
- Ordinary Backspace remaining owned by MathLive during editing. At adjacent inline object boundaries, Backspace/Delete provisionally selects the equation before normal document deletion; it never automatically converts an equation to text. PD-06 remains unapproved. This is prototype behavior, not final boundary acceptance.

The runtime imports package font CSS so Vite includes fonts in the application build. MathLive's dynamic font loading, sounds, compute engine and URL-opening hook are disabled. Calculation menus and virtual-keyboard toggles are hidden. No automatic equation detection, evaluation or solver was added. Notes remain unsaved between sessions.

## Files

| File | Change |
|---|---|
| `src/editor/equationPrototype.ts` | Inline/display nodes, insertion helper, node-view adapter and provisional keyboard boundaries. |
| `src/editor/mathLiveRuntime.ts` | Browser component initialization, local font CSS and disabled computation/sounds/external URL hook. |
| `src/editor/extensions.ts` | Registers the equation extensions alongside the existing single history extension. |
| `src/editor/PrototypeInsertControls.tsx` | Adds temporary inline/display insertion buttons. |
| `src/App.tsx`, `src/App.css`, `src/main.tsx` | Equation shortcut help, object/focus styling and MathLive startup import. |
| `package.json`, `package-lock.json` | Pins MathLive; no Playwright dependency remains. |
| `tests/editor.test.mjs` | Adds adapter/document checks and an actual MathLive server-side rendering check. |
| `documents/PROJECT_PROGRESS.md` | Updates implementation, user verification, automated evidence and remaining gates. |

## Checks and compatibility assessment

- **`npm test`: 23 tests passed.** All previous tests remain passing. Equation tests cover LaTeX JSON round-trip, selected/surrounding prose and marks, inline/display insertion, history-key and `beforeinput` routing, Escape/Enter/move-out handling, display exit at the document end, provisional select-then-delete and source restoration, equations in tables, structural undo and code insertion guards.
- **Actual MathLive parser check passed:** the installed package's server-side `convertLatexToMarkup` rendered a fraction/exponent sample into markup, without an image. This checks parsing/rendering availability, not interactive editing.
- **`npm run build`: passed** TypeScript and Vite. The output contains 19 local WOFF2 font assets. The JavaScript chunk is 1,422.92 kB minified / 412.79 kB gzip; Vite's size warning remains. Native startup performance has not been measured.
- **`npm ls --depth=0`: passed.** MathLive resolves to 0.111.4; Playwright is absent. The MathLive installation audit reported zero vulnerabilities at installation time.
- **Browser tests: not run**, per the user's instruction. Playwright had briefly been added before that instruction and was removed along with its temporary test/configuration files. No Chromium or additional browser was installed.
- **Native Tauri runtime tests: not run by the agent.** The attempted local dev-server check was blocked by sandbox port permissions; no native launch or performance/PDF check was performed.

Interactive adapter tests use a simulated MathLive field in the existing Happy DOM environment, not the real custom element. They drive document selection via transactions and suppress Happy DOM's synchronous `selectionchange` feedback, which differs from browser scheduling. They therefore do **not** prove MathLive typing, shadow-DOM focus, real selection mapping, Backspace semantics, IME or assistive-technology behavior. Public API/event definitions were checked against the installed package and [MathLive's API documentation](https://mathlive.io/mathlive/api/).

The proposed adapter is suitable for continued feasibility testing, but MathLive is **not yet accepted as the final stack choice**. Native input/focus/history compatibility and performance remain gates. LaTeX grammar restrictions, payload validation/migrations, rich clipboard fidelity and production accessibility remain future work.

## Manual tests in the Tauri window — pending

Launch from the project root with `npm run tauri dev`. Do not use valuable notes: this prototype still has no persistence.

1. **Inline text preservation:** type `Before after`, place the caret between the words and insert an inline equation. Type `x+1`. Confirm editable math appears and both words remain. Repeat with selected bold/italic prose: insertion should follow the range and preserve its text/marks.
2. **Keyboard entry and visible focus:** press Escape while editing; confirm the equation is visibly selected and the document has focus. Press Enter to edit again. Use Ctrl+Enter to return to surrounding prose and type additional text. From prose, use left/right arrows beside the equation to select it, then Enter. Also reach the equation wrapper with Tab and press Enter; ensure a focus outline is visible.
3. **Backspace and boundaries:** inside `x+1`, delete a character with Backspace. Confirm the equation remains an editable equation and surrounding text survives. At a field boundary, check arrows/Tab leave without a trap. Outside the field, Backspace adjacent to an inline equation should select first; a further deletion may remove it. Undo should restore its exact source. Report any unexpected conversion or lost text; this behavior is provisional.
4. **Display exit:** insert a display equation between prose and at the document end. Type `y=2`, then Ctrl+Enter. Confirm the caret enters an editable paragraph after it and existing following prose is retained. Test Escape/Enter and keyboard focus access for this equation too.
5. **Shared history:** make distinct edits in prose and an equation, pausing over 500 ms between groups. Undo/redo while inside math and again from prose/buttons. Check both equation source/rendering and prose return correctly. Undo through equation insertion and redo it; the document must retain keyboard access, with Enter available to edit the restored equation.
6. **Tables and code:** insert an inline equation inside a cell, exit it with Ctrl+Enter, and Tab to the next cell. Add/delete a column and undo/redo it; verify the equation and other cells survive. Ctrl+Enter again exits the table. Insert a code block, type text and confirm equation insertion is disabled there; code indentation and undo should still work.
7. **Selection and IME:** test mouse and Shift+arrow selections across prose/equation boundaries, repeated equations, real IME entry, resize and scrolling. Verify no lost composition, hidden focus, selection jump or history reset. These checks remain unvalidated until performed in Tauri.

Record the exact steps and expected/actual result for failures, especially focus traps, recent-history loss or surrounding-text changes. M1 remains open for these native checks, IME, startup, print/PDF and the stack decision. The agreed visual design and contextual selection toolbar remain pending.
