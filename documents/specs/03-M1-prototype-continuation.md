Continue Key Strokes M1. Read the specifications and current progress first.

User feedback:
- Undo and redo work, but undo stops after a limited number of steps.
- Tables need a way to add columns.

Investigate undo behavior before changing it:
- Identify the configured history depth and typing-group behavior.
- Check whether rerenders, focus changes or document replacement reset history.
- Verify that text, code and table operations share one history.
- Explain the observed limit; fix any unintended history loss. Do not introduce unlimited history.

Add accessible temporary table controls for inserting and deleting rows and columns. Structural changes must be undoable. Preserve table keyboard navigation and provide safe behavior when deleting the last row or column.

Run meaningful checks, provide a short manual test sequence, and update PROJECT_PROGRESS.md. Separate user-reported results from automated verification. Keep the final design and contextual toolbar pending.