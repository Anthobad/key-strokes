# M1 text editor prototype — implementation report

Date: 2026-12-08 (Asia/Beirut)  
Scope: [01-M1-prototype.md](../specs/01-M1-prototype.md)  
Status: initial text prototype implemented; M1 remains in progress.

## Delivered behavior

The Tauri + React starter screen was replaced with a clean white writing canvas. The editor starts with an empty paragraph and requests initial focus. Text is left-aligned, wraps within the available width, and uses system sans-serif typography. Responsive spacing supports smaller windows.

Tiptap/ProseMirror manages structured document content, selection and session history. The prototype supports paragraphs, bold and italic marks, plus undo and redo. It includes buttons for these commands, with active formatting states and disabled undo/redo buttons when the corresponding history operation is unavailable.

The editor has an accessible textbox label, multiline semantics and associated keyboard help. Buttons have accessible labels or visible names, formatting pressed states, shortcut tooltips and visible keyboard focus styling. These are implementation details, not evidence of a completed accessibility audit.

The interface explicitly displays “Prototype · not saved”. Content and undo history exist only for the current editor session; reloading or closing the app discards them.

## Keyboard commands

| Action | Windows/Linux | macOS |
|---|---|---|
| New paragraph | Enter | Enter |
| Bold | Ctrl+B | Command+B |
| Italic | Ctrl+I | Command+I |
| Undo | Ctrl+Z | Command+Z |
| Redo | Ctrl+Y or Ctrl+Shift+Z | Command+Shift+Z |

These bindings are supplied by Tiptap and were inspected in installed extension source. Native desktop key handling still needs manual verification.

## Implementation and files

| File | Change |
|---|---|
| [src/App.tsx](../../src/App.tsx) | Replaced starter content with the editor, formatting/history controls, keyboard help and unsaved-session indicator. Uses Tiptap editor state for toolbar availability and active marks. |
| [src/App.css](../../src/App.css) | Added white canvas styling, readable text, responsive spacing, button states and focus indicators. |
| [src/editor/extensions.ts](../../src/editor/extensions.ts) | Defined the explicit schema and history extension list: Document, Paragraph, Text, Bold, Italic and UndoRedo. |
| [package.json](../../package.json) | Added Tiptap dependencies pinned to version 3.35.2. |
| [package-lock.json](../../package-lock.json) | Recorded dependency resolution for the installed editor packages. |
| [index.html](../../index.html) | Changed the page title to Key Strokes and removed the Vite favicon reference. |
| [documents/PROJECT_PROGRESS.md](../PROJECT_PROGRESS.md) | Recorded implementation scope, PD-02 approval, verified results, manual checks and remaining M1 gates. |

Document state stays in ProseMirror rather than being copied into React state on every keystroke. The separate extension list provides a place to add future equation, code and table nodes. Those objects and their transaction adapters are not implemented yet.

Input and paste transformation rules are disabled, so typing markup does not automatically transform it. Supported rich-text formatting can still be parsed on paste through the editor schema; disabling paste rules does not force all pasted content to plain text.

## Verification performed

The following results were recorded during implementation on 2026-12-08; this report does not represent a new test run.

| Check | Result | Limits |
|---|---|---|
| `npm run build` | Passed TypeScript compilation and Vite production bundling. | Does not verify native runtime behavior. |
| `npm ls --depth=0` | Passed; installed top-level dependency tree resolved. | Does not establish feature correctness. |
| npm installation audit | Reported zero vulnerabilities at installation time. | A point-in-time dependency audit. |
| Inline Node/ProseMirror smoke check | Passed assertions for text insertion, combined bold/italic marks, formatting undo/redo, paragraph splitting and structured JSON round-trip. | Used ProseMirror schema/state/history directly; did not exercise the React UI, Tiptap keyboard event routing or a native WebView. The temporary check was not added as a repository test suite. |
| Installed shortcut source inspection | Confirmed formatting and history shortcut definitions. | Native shortcut execution remains unverified. |

Vite emitted a bundle-size warning: the generated JavaScript chunk was 557.43 kB minified, 172.56 kB gzip. The build succeeded; no startup or typing performance claim is established by that result.

No native Tauri build or launch, browser UI automation, screen-reader audit, IME test, print/PDF test or startup measurement was performed during this implementation session.

## Deferred scope and decisions

Persistence, accounts, cloud sync, AI, automatic detection, equations, code blocks and tables were deferred as specified. No Rust storage service or durable document format was introduced.

PD-02 is recorded as approved: local saving after 500 ms idle with a two-second maximum dirty interval during continuous typing, separate from cloud sync. The save scheduler and storage implementation are deferred. Other proposed decisions remain proposed; this scoped prototype does not adopt the full baseline specification.

## Launch and manual acceptance

From the project root, run the desktop app:

```bash
npm run tauri dev
```

For the browser frontend alone:

```bash
npm run dev
```

Open the URL printed by Vite, normally `http://localhost:1420`.

1. Confirm initial editor focus. Type several paragraphs, paste long text and resize the window to check wrapping.
2. Select text with the mouse and Shift+arrows. Apply bold and italic with shortcuts and buttons, including both marks together. Check toolbar pressed states.
3. Undo and redo typing and formatting with shortcuts and buttons. Confirm that content, marks and button availability update correctly.
4. Tab to the controls and activate them with Enter/Space. Check visible focus and the ability to return to writing.
5. Type ordinary prose, `square`, `alpha testing`, dates, `**text**` and code fences. Check that no automatic transformation or suggestion appears.
6. Exercise an IME and verify composition, committed text, caret placement and undo behavior in the native app.
7. Reload or reopen the app and confirm that the prototype starts empty, consistent with its unsaved-session indicator.

## Remaining M1 gates

M1 must remain open until the remaining feasibility work is demonstrated:

- Math, code and table focus, selection, entry/exit and shared undo behavior.
- IME and native keyboard behavior.
- Measured Tauri startup.
- A working native print/PDF route.
- A stack decision based on those prototype results.

The next step is manual acceptance of this text prototype, followed by the structured-object feasibility prototypes and native platform checks.
