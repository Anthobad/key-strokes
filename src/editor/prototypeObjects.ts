import { Extension, type Command } from "@tiptap/core";
import CodeBlock from "@tiptap/extension-code-block";
import { TableKit } from "@tiptap/extension-table";
import { TextSelection } from "@tiptap/pm/state";
import { closeHistory } from "@tiptap/pm/history";

// These prototypes use document nodes, never an executable code runtime or an
// embedded editor with its own undo stack. Replace their UI after feasibility.
export const indentCode = (outdent: boolean): Command => ({ tr, dispatch }) => {
  const { $from, $to, empty, from, to } = tr.selection;
  if ($from.parent.type.name !== "codeBlock" || !$from.sameParent($to)) return false;
  if (!dispatch) return true;

  if (empty && !outdent) {
    tr.insertText("  ", from);
    return true;
  }

  const text = $from.parent.textContent;
  const start = $from.start();
  const first = text.lastIndexOf("\n", $from.parentOffset - 1) + 1;
  const last = $to.parentOffset;
  const edits: { pos: number; remove: number }[] = [];
  for (let offset = first; offset <= last;) {
    // A selection ending at the next line's start excludes that line.
    if (offset === last && !empty && offset !== first) break;
    const remove = text[offset] === "\t" ? 1 : (text.slice(offset).match(/^ {1,2}/)?.[0].length ?? 0);
    edits.push({ pos: start + offset, remove });
    const next = text.indexOf("\n", offset);
    if (next < 0) break;
    offset = next + 1;
  }
  for (const edit of edits.reverse()) {
    if (outdent) {
      if (edit.remove) tr.delete(edit.pos, edit.pos + edit.remove);
    } else tr.insertText("  ", edit.pos);
  }
  tr.setSelection(TextSelection.create(tr.doc, tr.mapping.map(from), tr.mapping.map(to)));
  return true;
};

export const exitPrototypeObject: Command = ({ tr, dispatch }) => {
  const { $from, $to } = tr.selection;
  // Exit the outermost object, including code nested in a table cell.
  for (let depth = 1; depth <= $from.depth; depth++) {
    const node = $from.node(depth);
    if (node.type.name !== "table" && node.type.name !== "codeBlock") continue;
    if ($to.pos > $from.after(depth)) return false;
    const after = $from.after(depth);
    const $after = tr.doc.resolve(after);
    const paragraph = tr.doc.type.schema.nodes.paragraph;
    const next = $after.nodeAfter;
    if (next?.type !== paragraph && !$after.parent.canReplaceWith($after.index(), $after.index(), paragraph)) return false;
    if (dispatch) {
      closeHistory(tr);
      if (next?.type !== paragraph) tr.insert(after, paragraph.create());
      tr.setSelection(TextSelection.create(tr.doc, after + 1)).scrollIntoView();
    }
    return true;
  }
  return false;
};

const PrototypeKeys = Extension.create({
  name: "prototypeObjectKeys",
  priority: 1000,
  addKeyboardShortcuts() {
    const run = (command: Command) => !this.editor.view.composing && this.editor.commands.command(command);
    return {
      Tab: () => run(indentCode(false)),
      "Shift-Tab": () => run(indentCode(true)),
      "Ctrl-Enter": () => run(exitPrototypeObject),
      "Meta-Enter": () => run(exitPrototypeObject),
    };
  },
});

export const prototypeObjectExtensions = [
  TableKit.configure({ table: { resizable: false } }),
  CodeBlock.configure({ exitOnTripleEnter: false }),
  PrototypeKeys,
];
