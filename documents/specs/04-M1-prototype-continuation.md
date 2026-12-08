Continue Key Strokes M1. Read both specifications, PROJECT_PROGRESS.md and the current implementation first.

User reports that the latest undo behavior and table controls work. Record this as user verification, separate from automated results.

Add an editable equation feasibility prototype:
- Use the proposed MathLive adapter, evaluating compatibility before committing to it.
- Provide temporary controls to insert inline and display equations.
- Preserve editable LaTeX source rather than storing an image.
- Support entering, editing and leaving equations using the keyboard, with visible focus and an accessible exit route.
- Preserve surrounding text and selection.
- Integrate equation edits with the document undo/redo history. Avoid competing independent histories.
- Handle ordinary Backspace inside math safely. Treat object-boundary behavior as provisional because PD-06 remains unapproved.
- Do not add automatic equation detection or computation yet.

Verify interactions between prose, equations, tables and code. Run appropriate checks and provide manual tests for focus, selection, undo/redo and text preservation.

Update PROJECT_PROGRESS.md with demonstrated results and remaining limitations. Keep M1 open and retain the agreed visual design and contextual toolbar as pending.