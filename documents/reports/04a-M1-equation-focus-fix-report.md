# Equation insertion and focus regression fix

Date: 2026-12-08 (Asia/Beirut)

## User-reported failure

The user reports that equation buttons appear to do nothing, typing loses the caret, repeated clicks delete text, and Backspace causes text to appear at unexpected positions. This is a failed native feasibility result for the preceding equation prototype. The earlier passing simulated-field tests did not establish usable MathLive behavior in Tauri.

## Confirmed defect and changes

Equation insertion used Tiptap's chained `focus()` command before immediately focusing MathLive. The installed command schedules a document focus with `requestAnimationFrame`. On the next frame, that queued callback steals focus back from MathLive while an equation atom is selected. Document typing can then replace the atom instead of editing math. A new regression test reproduced this deferred focus theft before the fix.

Removed the chained document `focus()` from equation insertion. The insertion transaction preserves the current document selection until it selects the new node, then focuses its math field without queuing a second document focus.

Additional input-boundary corrections:

- Set the math-field host explicitly `contenteditable="false"`. MathLive uses its own shadow-DOM input; the host should not become another browser-editable part of the notebook.
- Stop `input` and `beforeinput` propagation at the adapter while continuing to write equation changes through ProseMirror transactions and route undo/redo through document history.
- Prevent mouse-down default behavior on equation insert buttons so a mouse click does not move focus away from the insertion selection before the command runs. Native buttons remain keyboard reachable and activatable.

Changed `src/editor/equationPrototype.ts`, `src/editor/PrototypeInsertControls.tsx`, and `tests/editor.test.mjs`. No packages or browsers were installed.

## Verification

- Before the fix, the new queued-frame regression failed: document focus ran after MathLive focus.
- After the fix, `npm test` passed **26 tests**, including both inline/display delayed-focus checks and math input-host/event isolation, plus all prior text, table, code, equation and history checks.
- `npm run build` passed TypeScript and Vite. The existing bundle warning remains: 1,423.07 kB minified JavaScript / 412.81 kB gzip.
- **Browser tests: not run**, per the user's instruction. No native Tauri run was performed by the agent.

The confirmed focus race is fixed in the tested code path. These tests still use a simulated math field, and cannot establish that every reported native symptom is resolved. MathLive compatibility remains provisional until the Tauri retest below succeeds. M1 and the final design/contextual toolbar remain open.

## Focused Tauri retest

1. In the updated Tauri window (`npm run tauri dev`), type `Before after`. Put the caret between the words, click **Insert inline equation**, wait a second, then type `x+1`. The equation should remain visible and focused; both surrounding words should remain intact.
2. Press Backspace once while editing math. Only math content should change. Click elsewhere in the prose, type, then re-enter the equation with arrows/Enter or a click. Confirm the caret stays where expected and no prose moves or disappears.
3. Press Escape and Enter to select/re-enter the equation. Press Ctrl+Enter to resume prose, type more, and undo/redo. Repeat with **Insert display equation** and with an equation in a table cell.

If an equation still fails to appear, report whether an outlined equation box is visible and whether the first click or the first typed character triggers the failure. That would identify a remaining mounting/rendering problem distinct from the reproduced queued-focus race.
