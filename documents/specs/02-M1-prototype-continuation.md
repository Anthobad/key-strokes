Continue Key Strokes M1. Read the specifications, PROJECT_PROGRESS.md and current implementation first.

User verification: the app opens, text formatting works, and undo/redo work. The agreed visual design and contextual selection toolbar are still pending; preserve them in the checklist.

Add a focused feasibility step:
- Editable tables with a simple temporary insert control.
- Code blocks with a simple temporary insert control. Code must never execute.
- Table Tab/Shift+Tab navigation; Tab in the final cell adds a row.
- Code Tab/Shift+Tab indentation.
- Ctrl+Enter exits a table or code block into an editable paragraph.
- A single document undo/redo history covering text, table edits and code edits.
- Preserve existing formatting and keyboard behavior.

Temporary controls are prototype tools, not the final agreed toolbar. Keep these additions isolated so we can revise them after testing.

Run appropriate checks and provide manual keyboard tests. Update PROJECT_PROGRESS.md with implementation details, automated results and remaining user validation separately. Keep M1 open: equations, IME, selection boundaries, startup and PDF feasibility still need validation.