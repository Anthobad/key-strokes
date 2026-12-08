# M1 continuation — undo investigation and table controls

Date: 2026-12-08 (Asia/Beirut)  
Scope: [03-M1-prototype-continuation.md](../specs/03-M1-prototype-continuation.md)  
Status: implemented and checked automatically; native user validation pending. M1 remains open.

## User feedback

The user reports that undo/redo work but undo eventually stops, and requests a way to add table columns. This report distinguishes that feedback from automated findings; the feedback does not specify an exact number of undo operations or establish a reset bug.

## Undo investigation, before changing the configuration

The installed Tiptap UndoRedo 3.35.2 extension defaults to **100 history events** and a **500 ms new-group delay**. An event is an undoable group, not a keystroke. Adjacent typing in quick succession normally forms a single group; a pause longer than 500 ms or a nonadjacent edit starts a new group. Composition and explicit history boundaries also affect grouping.

ProseMirror trims old events in batches: its installed implementation allows up to 20 events beyond the configured depth before pruning back to the target. A deterministic test adding 145 explicitly separated events retained 103 undoable events; undo stopped with the earliest 42 edits still in the document. This reproduces an expected bounded-history limit, not lost recent history.

The source and lifecycle checks found:

- One UndoRedo extension serves prose, table nodes and code blocks. There is no separate code editor history. The existing mixed-content undo/redo test passes.
- `App` uses `useEditor` with its default empty dependency list and stable extension instances. There are no `setContent`, manual document replacement, editor destruction or state-recreation calls in the application code.
- A React hook test with inline content/options like App's retained the same editor instance, document, undo depth and redo depth through rerenders and editor-options updates. Direct DOM focus/blur/focus also retained history.
- Inline initial content is initialization data; ordinary React rerenders do not replace the current document. Reload, actual unmount/recreation or app close ends this in-memory session and loses its document/history, as already disclosed by the unsaved-session indicator.

No unintended reset was reproduced in these checks. The exact cause of the user's observed stopping point cannot be confirmed without their edit sequence, but it is consistent with the default bounded retention and typing grouping. The configuration now states the existing values explicitly in `src/editor/extensions.ts`; neither the depth nor the grouping delay was increased. Unlimited history was not introduced.

## Temporary table controls

Added a labeled fieldset containing native keyboard-accessible buttons:

- Insert row above / Insert row below.
- Delete selected rows.
- Insert column left / Insert column right.
- Delete selected columns.

Controls operate on the editor's current cell or selected cell rectangle. They remain visible and disabled outside a table. Visible help explains the selection requirement and minimum dimensions. Button availability updates with editor state, and the execution helper rechecks the same guards before modifying content.

Deleting the last row or column is disabled, keeping at least one editable cell. The guard also rejects a cell-range deletion spanning every row or every column, even in a larger table. No table contents are silently removed by such a rejected action. This policy applies to these new controls; existing document/object selection and deletion shortcuts remain unchanged.

Each successful control action is separated from typing on both sides with ProseMirror history boundaries. It is one undoable structural action; undo restores removed rows/columns and their cell contents. The boundaries do not clear previous undo/redo history. Standard behavior still applies: making a new content edit after undo discards the redo branch.

Existing cell Tab/Shift+Tab navigation, last-cell Tab row creation, code indentation and Ctrl+Enter exits remain in place. No final toolbar or visual design was implemented.

## Files changed

| File | Purpose |
|---|---|
| `src/editor/prototypeTableActions.ts` | Shared action definitions, availability/last-dimension guards and history-isolated execution. |
| `src/editor/PrototypeTableControls.tsx` | Labeled temporary controls and explanation, reactive disabled states. |
| `src/editor/extensions.ts` | Explicit existing 100-event / 500 ms history policy. |
| `src/App.tsx`, `src/App.css` | Mount and style the temporary table fieldset. |
| `tests/editor.test.mjs` | History grouping/retention and React lifecycle checks, six structural-action round trips and minimum-dimension guards. |
| `documents/PROJECT_PROGRESS.md` | User feedback, automated evidence, remaining manual validation and next action. |

No dependencies or native/Rust code were changed in this step.

## Automated verification

- Before implementation: `npm test` passed nine tests, including the new history-retention/grouping and React lifecycle investigations.
- After implementation: `npm test` passed **16 tests**. All previous editor tests still pass. Added checks cover each of the six controls, structural-step separation from subsequent typing, content-preserving undo/redo, dimensions, rejected full-range deletion and last-cell editability/navigation.
- `npm run build` passed TypeScript and Vite. The existing size warning remains: JavaScript is 612.42 kB minified, 189.20 kB gzip, above Vite's 500 kB warning threshold.

Tests use Happy DOM on Node 24.23.0. They test actual editor commands, keyboard events and a React hook lifecycle, but do not establish native WebView focus, mouse/keyboard access to the new fieldset, IME or real-world performance. No native app launch, startup measurement or print/PDF validation was performed in this session.

## Short manual test sequence — pending

Run `npm run tauri dev` from the project root.

1. Insert a table and type distinct values in its cells. Select a middle cell, then try all four insertion buttons. Check that rows/columns appear on the named side. Tab to the buttons and activate with Enter/Space as well as using the mouse.
2. Delete a populated row and column. Undo each deletion and verify exact cell text returns; redo it. Type immediately after an insertion/deletion, then undo: typing and the structural action should undo separately.
3. Reduce the table to one row and one column. Both delete buttons should be disabled and the remaining cell should stay editable. Tab from that cell should add a row; Shift+Tab should navigate backward. Ctrl+Enter should return to prose after the table.
4. Make distinct edits in prose, a cell and a code block. Switch focus to controls and back, and undo/redo through the edits. Try a quick typing burst versus typing separated by pauses over 500 ms; undo should operate on groups. Do not expect unlimited retention or retention across reload/close.

If recent history disappears after only a few deliberately separated edits, record the exact sequence, whether the app was reloaded, and whether undo stopped with earlier text remaining. That would distinguish expected grouping/retention from a native-path issue not reproduced here.

Final visual design and the contextual selection toolbar remain pending. M1 also remains open for equations, native selection boundaries/shared-undo validation, IME, startup measurement, print/PDF feasibility and the resulting stack decision.
