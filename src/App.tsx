import { EditorContent, useEditor, useEditorState } from "@tiptap/react";
import { editorExtensions } from "./editor/extensions";
import "./App.css";
import { PrototypeInsertControls } from "./editor/PrototypeInsertControls";
import { PrototypeTableControls } from "./editor/PrototypeTableControls";

function App() {
  const editor = useEditor({
    extensions: editorExtensions,
    content: { type: "doc", content: [{ type: "paragraph" }] },
    autofocus: "start",
    // Formatting is explicit in this prototype, including when typing ** or *.
    enableInputRules: false,
    enablePasteRules: false,
    editorProps: {
      attributes: {
        class: "writing-canvas",
        role: "textbox",
        "aria-label": "Note content",
        "aria-multiline": "true",
        "aria-describedby": "editor-help",
        spellcheck: "true",
      },
    },
  });
  const state = useEditorState({
    editor,
    selector: ({ editor }) => ({
      bold: editor?.isActive("bold") ?? false,
      italic: editor?.isActive("italic") ?? false,
      canUndo: editor?.can().undo() ?? false,
      canRedo: editor?.can().redo() ?? false,
    }),
  });

  return (
    <main className="workspace">
      <header className="editor-header">
        <h1>Key Strokes</h1>
        <span className="session-note">Prototype · not saved</span>
      </header>
      <div className="formatting-controls" role="group" aria-label="Text formatting and history">
        <button type="button" aria-label="Bold" aria-pressed={state?.bold ?? false}
          title="Bold (Ctrl+B / ⌘B)" disabled={!editor}
          onClick={() => editor?.chain().focus().toggleBold().run()}><strong>B</strong></button>
        <button type="button" aria-label="Italic" aria-pressed={state?.italic ?? false}
          title="Italic (Ctrl+I / ⌘I)" disabled={!editor}
          onClick={() => editor?.chain().focus().toggleItalic().run()}><em>I</em></button>
        <span className="control-divider" aria-hidden="true" />
        <button type="button" disabled={!state?.canUndo} title="Undo (Ctrl+Z / ⌘Z)"
          onClick={() => editor?.chain().focus().undo().run()}>Undo</button>
        <button type="button" disabled={!state?.canRedo} title="Redo (Ctrl+Y / Ctrl+Shift+Z / ⌘⇧Z)"
          onClick={() => editor?.chain().focus().redo().run()}>Redo</button>
      </div>
      <PrototypeInsertControls editor={editor} />
      <PrototypeTableControls editor={editor} />
      <EditorContent editor={editor} />
      <p id="editor-help" className="editor-help">
        Enter for a new paragraph · Ctrl/⌘ B bold · Ctrl/⌘ I italic · Ctrl/⌘ Z undo
        <br />Tables: Tab / Shift+Tab move cells · Code: Tab / Shift+Tab indent · Ctrl/⌘ Enter exits
        <br />Equations: arrows select · Enter edits · Esc selects · Ctrl/⌘ Enter exits to text
      </p>
    </main>
  );
}

export default App;
