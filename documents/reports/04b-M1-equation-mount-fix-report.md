# Equation mounting failure and editability fix

Date: 2026-12-08 (Asia/Beirut)

## Report and reproduction

After the focus fix, the user reports typing `before  after`, inserting an inline equation between the words, and seeing `before` disappear with no equation box. This is a failed native retest; the earlier fix did not resolve the complete problem.

Using the actual installed MathLive browser component inside the existing Happy DOM dependency reproduced an exception during ProseMirror node-view construction: **`Error: Mathfield not mounted`**, thrown by MathLive's `menuItems` setter. The adapter assigned that property while constructing a detached math field. The setter requires the internal mathfield created by `connectedCallback`.

The exception interrupted ProseMirror's DOM update after its document transaction had applied. The reproduced document JSON retained the surrounding text, but the visible DOM was incomplete. This explains how insertion could show no box and leave the displayed notebook out of sync; it does not establish that every previously reported native editing symptom has been reproduced.

## Corrections

- Moved menu configuration and initial private-history reset to MathLive's `mount` event. No mount-only menu API is invoked while constructing a detached node view. The mount listener is removed on destruction.
- Corrected the preceding fix's `contenteditable="false"` attribute on the math-field host. MathLive uses that attribute as its editability flag, so the previous guard disabled math editing. The host is now explicitly editable; its outer ProseMirror wrapper stays noneditable, and existing event isolation remains in place.
- Strengthened the existing simulated field to reject premature menu configuration, matching the real component's lifecycle contract.
- Added `tests/fixtures/mathlive-lifecycle.mjs`, run in an isolated Node process by the editor suite. It loads the actual installed MathLive custom element, not the SSR renderer or a field test double. It verifies inline/display mounting, menu configuration, editability, MathLive insert/delete commands reaching document transactions, document/view text preservation and undo/redo source restoration.

Changed `src/editor/equationPrototype.ts`, `tests/editor.test.mjs`, and the new lifecycle fixture. No dependencies or browsers were installed. The prior queued-focus fix remains in place.

## Results and limits

- `npm test`: **27 tests passed**. The sandbox initially blocked the isolated child process with EPERM; rerunning the existing suite with execution permission passed all 27 tests.
- `npm run build`: TypeScript and Vite passed. The existing bundle warning remains (1,423.15 kB minified JS / 412.85 kB gzip).
- Browser tests: **not run**, as instructed. No native Tauri launch was performed by the agent.

The actual-component fixture still uses Happy DOM, with a FontFaceSet readiness shim because that environment lacks `document.fonts`. It asserts lifecycle, editability, source/transaction integration and text preservation, not visual layout, font metrics, physical keyboard/IME behavior or native WebView selection. M1 and MathLive stack acceptance remain open pending the native retest. Final design and contextual toolbar remain pending.

## Native retest

Copy any prototype text you want to keep before restarting; this prototype still does not save notes. Stop the old development process and restart `npm run tauri dev` so the existing editor is recreated with the corrected adapter.

1. Type `before  after` and place the caret between the words.
2. Click **Insert inline equation**. Both words should remain visible, with an outlined equation box between them.
3. Type `x+1` in that box. Press Backspace once; only the math should change.
4. Press Ctrl+Enter and continue normal prose. Undo/redo the equation edits. Repeat with a display equation and an equation in a table cell.

Record the actual result separately from automated checks. If no box appears again, this remains a native failure and must not be marked accepted.
