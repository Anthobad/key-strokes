import type { Editor } from "@tiptap/core";
import { closeHistory } from "@tiptap/pm/history";
import { isInTable, selectedRect } from "@tiptap/pm/tables";

export const tableActions = [
  { command: "addRowBefore", label: "Insert row above" },
  { command: "addRowAfter", label: "Insert row below" },
  { command: "deleteRow", label: "Delete selected rows" },
  { command: "addColumnBefore", label: "Insert column left" },
  { command: "addColumnAfter", label: "Insert column right" },
  { command: "deleteColumn", label: "Delete selected columns" },
] as const;
export type TableAction = (typeof tableActions)[number]["command"];

export function canRunTableAction(editor: Editor | null, action: TableAction): boolean {
  if (!editor || !editor.isEditable || !isInTable(editor.state)) return false;
  const rect = selectedRect(editor.state);
  // Protect both single-cell selections and ranges spanning every row/column.
  if (action === "deleteRow" && rect.bottom - rect.top >= rect.map.height) return false;
  if (action === "deleteColumn" && rect.right - rect.left >= rect.map.width) return false;
  return editor.can()[action]();
}

export function runTableAction(editor: Editor | null, action: TableAction): boolean {
  if (!editor || editor.view.composing || !canRunTableAction(editor, action)) return false;
  // Separate structural changes from typing on both sides, without clearing
  // earlier undo or redo entries. Guard again here, not only in the button UI.
  editor.view.dispatch(closeHistory(editor.state.tr));
  const handled = editor.chain().focus()[action]().run();
  if (handled) editor.view.dispatch(closeHistory(editor.state.tr));
  return handled;
}
