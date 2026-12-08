# M1 continuation — tables and code feasibility

Date: 2026-12-08 (Asia/Beirut)  
Scope: [continuation specification](../specs/02-M1-prototype-continuation.md)  
Status: implemented; native user validation pending; M1 remains open.

## Changes

- Added editable 2-row × 3-column tables through a temporary Insert table button. Tab moves forward through cells; Shift+Tab moves backward. Tab in the last cell adds a row and selects its first cell. Shift+Tab in the first cell falls through to normal focus navigation.
- Added plain-text code blocks through a temporary Insert code block button. Code is rendered as text inside `pre`/`code`; there is no execution action or runtime. Tab inserts two spaces at a caret or indents selected lines. Shift+Tab removes up to two leading spaces or one leading tab from the current/selected lines. Selecting up to a following line's start excludes that line.
- Ctrl+Enter (also Command+Enter) leaves either object for a following editable paragraph, reusing an existing paragraph when available. Code inside a table exits the containing table. Existing following text is preserved.
- Kept the existing paragraph, bold/italic and undo/redo functionality. Tables and code are native ProseMirror nodes using the same UndoRedo extension as ordinary text. No separate embedded-editor history was added.
- Kept initial focus, the white canvas, disabled automatic input/paste transformation rules and the unsaved-session indicator. Temporary insert buttons are disabled within tables/code blocks.

Object extensions and keyboard behavior live in `src/editor/prototypeObjects.ts`; temporary controls live in `src/editor/PrototypeInsertControls.tsx`. The central extension list imports these prototypes. `src/App.tsx` mounts the controls and shortcut help; `src/App.css` supplies basic table/code styles. Tiptap table and code-block dependencies are pinned to 3.35.2 in the package files. Happy DOM is a development-only test dependency.

The final agreed visual design and contextual selection toolbar remain pending. The current controls are temporary feasibility tools. Equations, code syntax highlighting/language controls, final object inspectors and durable storage are outside this step.

## Evidence

**User verification supplied in the continuation spec:** the application opens, text formatting works, and undo/redo work for the first prototype. This does not validate the new table/code behavior.

**Automated this session:**

- `npm test`: seven tests passed using the actual Tiptap editor and keyboard events in Happy DOM. Coverage includes cell navigation, final-cell row insertion and undo/redo, object exits and following-paragraph reuse, caret and selected-line indentation/outdent, selection ending at the next line's start, combined formatting shortcuts, inert code rendering, and a shared undo/redo sequence across prose, table insertion/cell edits and code edits.
- `npm run build`: TypeScript and Vite passed. The JavaScript bundle remains above Vite's 500 kB warning threshold (approximately 611 kB minified / 189 kB gzip).
- Dependency installation audit reported zero vulnerabilities at installation time.

The tests use a simulated DOM on Node 24.23.0 and are stored in `tests/editor.test.mjs`. They do not establish native WebView rendering, OS focus traversal, IME support, all selection boundaries or performance. No native build/launch, startup measurement or print/PDF validation was performed in this session.

## Manual keyboard acceptance — pending user validation

Run `npm run tauri dev` for desktop, or `npm run dev` for the browser frontend. Notes still reset on reload/close.

1. Type prose and apply bold/italic with Ctrl+B/I. Undo with Ctrl+Z and redo with Ctrl+Y or Ctrl+Shift+Z. Check existing behavior remains intact.
2. Insert a table. Type in its first cell, Tab forward, then Shift+Tab backward. Visit all six cells; Tab from the final cell should create a third row and place the caret in its first cell. Undo and redo the new row.
3. Press Ctrl+Enter from a middle cell and type ordinary prose after the table. Confirm the caret is outside the table. Re-enter a cell and repeat; check the existing following paragraph is reused with its content intact.
4. Insert a code block after the prose. Type multiple lines. Test Tab at a caret and Shift+Tab on an indented line. Select partial text across multiple lines and verify whole-line indentation/outdent. A selection ending at a following line's start should leave that line unchanged.
5. Type code and HTML such as `<script>alert(1)</script>` inside the block. It should remain visible literal text with no execution. Press Ctrl+Enter and continue ordinary text outside the block.
6. Make distinct edits in prose, table cells and code; repeatedly undo through them, then redo. Check content and formatting are restored in one document history. Continuous nearby typing may be grouped into one undo step.
7. Check arrow navigation, mouse/keyboard selections crossing object boundaries, first-cell Shift+Tab, buttons via keyboard, and narrow-window wrapping. Report any focus trap or content loss. These broader selection/native focus boundaries remain a feasibility gate.
8. Exercise IME composition inside prose, cells and code. Verify committed text and undo; this remains unvalidated until tested with a real input method.

## Remaining gates

M1 remains open for equations, IME, selection boundaries and shared-undo acceptance in the native app, measured startup, print/PDF feasibility and a stack decision. Final visual design and the contextual selection toolbar also remain on the checklist.
