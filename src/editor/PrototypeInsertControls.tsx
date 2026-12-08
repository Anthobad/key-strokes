import { type Editor, useEditorState } from "@tiptap/react";
import { insertEquation } from "./equationPrototype.ts";
import { TextSelection } from "@tiptap/pm/state";
import { closeHistory } from "@tiptap/pm/history";

export function PrototypeInsertControls({ editor }: { editor: Editor | null }) {
  const canInsert = useEditorState({
    editor,
    selector: ({ editor }) => !!editor && !editor.isActive("table") && !editor.isActive("codeBlock"),
  });
  const canInsertEquation = useEditorState({
    editor,
    selector: ({ editor }) => !!editor && !editor.isActive("codeBlock") && editor.state.selection instanceof TextSelection,
  });
  const begin = () => editor?.chain().focus().command(({ tr }) => {
    closeHistory(tr);
    return true;
  });
  return (
    <div className="prototype-controls" role="group" aria-label="Temporary prototype insert controls">
      <span>Prototype tools</span>
      <button type="button" disabled={!canInsert}
        onClick={() => begin()?.insertTable({ rows: 2, cols: 3, withHeaderRow: false }).run()}>
        Insert table
      </button>
      <button type="button" disabled={!canInsert}
        onClick={() => begin()?.setCodeBlock().run()}>Insert code block</button>
      <button type="button" disabled={!canInsertEquation}
        onMouseDown={event => event.preventDefault()}
        onClick={() => insertEquation(editor, false)}>Insert inline equation</button>
      <button type="button" disabled={!canInsertEquation}
        onMouseDown={event => event.preventDefault()}
        onClick={() => insertEquation(editor, true)}>Insert display equation</button>
    </div>
  );
}
