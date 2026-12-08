Read PROJECT_PROGRESS.md and both specification files before making changes.

The new Key Strokes Tauri + React + TypeScript starter has successfully opened in WSL. Both specifications and the progress checklist are now in this folder.

Start M1 with a small editor prototype:
- Replace the starter screen with a clean white writing canvas.
- Use Tiptap/ProseMirror for structured text editing.
- Support paragraphs, bold, italic, and undo/redo with standard keyboard shortcuts.
- Keep the editor ready for later equations, code blocks and tables.
- Keep this first step focused on the editor; defer accounts, cloud sync, AI and automatic detection.

PD-02 is approved: local saving after 500 ms idle, with a two-second maximum dirty interval during continuous typing, separate from cloud sync. Persistence does not need to be implemented in this first step. Other PDs remain proposed.

Run the appropriate checks, explain how to launch and manually test the result, and update PROJECT_PROGRESS.md with actual changes and verified results. Do not mark M1 complete until its remaining feasibility gates pass.