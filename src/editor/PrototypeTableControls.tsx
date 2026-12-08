import { type Editor, useEditorState } from "@tiptap/react";
import { canRunTableAction, runTableAction, tableActions } from "./prototypeTableActions.ts";

export function PrototypeTableControls({ editor }: { editor: Editor | null }) {
  const enabled = useEditorState({
    editor,
    selector: ({ editor }) => tableActions.map(({ command }) => canRunTableAction(editor, command)),
  });
  return (
    <fieldset className="prototype-controls table-controls" aria-describedby="table-controls-help">
      <legend>Temporary table tools</legend>
      {tableActions.map(({ command, label }, index) => (
        <button key={command} type="button" disabled={!enabled?.[index]}
          onClick={() => runTableAction(editor, command)}>{label}</button>
      ))}
      <p id="table-controls-help">
        Select a cell or cell range first. Keep at least one row and one column; deletion is disabled if it would remove all of either.
      </p>
    </fieldset>
  );
}
