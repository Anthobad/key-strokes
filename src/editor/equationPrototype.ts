import { Extension, Node, type Editor, type NodeViewRendererProps } from "@tiptap/core";
import { NodeSelection, TextSelection } from "@tiptap/pm/state";
import { closeHistory } from "@tiptap/pm/history";
import type { Node as ProseMirrorNode } from "@tiptap/pm/model";

// Kept independent of MathLive's browser-only import so transaction tests can
// exercise the adapter contract. main.tsx registers the actual web component.
export interface EquationField extends HTMLElement {
  value: string;
  position: number;
  defaultMode: "inline-math" | "math";
  selection: { ranges: [number, number][]; direction?: "forward" | "backward" | "none" };
  lastOffset: number;
  setValue(value: string, options: { silenceNotifications: boolean }): void;
  resetUndo(): void;
  mathVirtualKeyboardPolicy: string;
  menuItems: readonly unknown[];
}
export const isEquation = (node: ProseMirrorNode | null | undefined) =>
  node?.type.name === "inlineEquation" || node?.type.name === "displayEquation";

export function insertEquation(editor: Editor | null, display: boolean): boolean {
  if (!editor || editor.view.composing || !editor.isEditable || editor.isActive("codeBlock") ||
    !(editor.state.selection instanceof TextSelection)) return false;
  const id = crypto.randomUUID();
  const pos = editor.state.selection.to;
  // Insert at the end of a range, retaining all selected prose and its marks.
  // Do not call Tiptap's focus() command here: it queues a document focus on
  // the next frame, stealing focus back after we enter the embedded math field.
  const handled = editor.chain().command(({ tr }) => { closeHistory(tr); return true; })
    .insertContentAt(pos, { type: display ? "displayEquation" : "inlineEquation", attrs: { id, latex: "" } })
    .command(({ tr }) => {
      let inserted = -1;
      tr.doc.descendants((node, position) => { if (node.attrs.id === id) inserted = position; });
      if (inserted < 0) return false;
      tr.setSelection(NodeSelection.create(tr.doc, inserted));
      return true;
    }).run();
  if (handled) {
    editor.view.dispatch(closeHistory(editor.state.tr));
    focusSelectedEquation(editor);
  }
  return handled;
}

function focusSelectedEquation(editor: Editor): boolean {
  const selection = editor.state.selection;
  if (!(selection instanceof NodeSelection) || !isEquation(selection.node)) return false;
  const dom = editor.view.nodeDOM(selection.from);
  if (!(dom instanceof HTMLElement)) return false;
  dom.querySelector<HTMLElement>("math-field")?.focus();
  return true;
}

export function equationNodeView({ node: initial, editor, getPos }: NodeViewRendererProps) {
  let node = initial;
  let syncing = false;
  let destroyed = false;
  const dom = document.createElement(node.isInline ? "span" : "div");
  dom.className = `equation-prototype ${node.isInline ? "inline-equation" : "display-equation"}`;
  dom.contentEditable = "false";
  dom.tabIndex = 0;
  dom.setAttribute("role", "group");
  dom.setAttribute("aria-label", `${node.isInline ? "Inline" : "Display"} equation. Enter to edit. Escape selects equation. Control Enter exits.`);
  const field = document.createElement("math-field") as EquationField;
  field.tabIndex = -1;
  // MathLive uses this attribute as its own editability flag. Its host must
  // be editable; the enclosing node-view wrapper isolates it from ProseMirror.
  field.setAttribute("contenteditable", "true");
  field.setAttribute("aria-label", "Editable equation");
  field.setAttribute("aria-description", "Escape selects the equation. Control Enter exits to text. Undo and redo use document history.");
  field.mathVirtualKeyboardPolicy = "manual";
  field.defaultMode = node.isInline ? "inline-math" : "math";
  // LaTeX is data, never injected as HTML.
  field.setValue(node.attrs.latex, { silenceNotifications: true });
  dom.append(field);
  const hint = document.createElement("span");
  hint.className = "equation-exit-hint";
  hint.textContent = "Esc selects · Ctrl/⌘ Enter exits";
  hint.setAttribute("aria-hidden", "true");
  dom.append(hint);

  const position = () => {
    if (destroyed) return undefined;
    const pos = getPos();
    return typeof pos === "number" && isEquation(editor.state.doc.nodeAt(pos)) ? pos : undefined;
  };
  const boundary = () => editor.view.dispatch(closeHistory(editor.state.tr));
  const select = () => {
    const pos = position();
    if (pos === undefined) return;
    editor.view.dispatch(editor.state.tr.setSelection(NodeSelection.create(editor.state.doc, pos)));
  };
  const exit = (direction: -1 | 1, selectOnly = false) => {
    const pos = position();
    if (pos === undefined) return;
    // Finish the embedded focus/blur cycle before setting document selection.
    // Otherwise a DOM-selection read during focus can replace NodeSelection.
    field.blur();
    editor.view.focus();
    boundary();
    if (selectOnly) select();
    else {
      const tr = editor.state.tr;
      if (node.isInline) tr.setSelection(TextSelection.create(tr.doc, direction < 0 ? pos : pos + node.nodeSize));
      else {
        const edge = direction < 0 ? pos : pos + node.nodeSize;
        const $edge = tr.doc.resolve(edge);
        const adjacent = direction < 0 ? $edge.nodeBefore : $edge.nodeAfter;
        if (adjacent?.type.name === "paragraph") {
          tr.setSelection(TextSelection.create(tr.doc, direction < 0 ? edge - 1 : edge + 1));
        } else {
          tr.insert(edge, editor.schema.nodes.paragraph.create());
          tr.setSelection(TextSelection.create(tr.doc, edge + 1));
        }
      }
      editor.view.dispatch(tr.scrollIntoView());
      boundary();
    }
  };
  const onInput = (event: Event) => {
    event.stopPropagation();
    const pos = position();
    if (syncing || pos === undefined) return;
    const current = editor.state.doc.nodeAt(pos)!;
    if (current.attrs.latex !== field.value) {
      editor.view.dispatch(editor.state.tr.setNodeMarkup(pos, undefined, { ...current.attrs, latex: field.value }));
    }
    // MathLive must never offer a competing content history.
    field.resetUndo();
  };
  const history = (redo: boolean) => {
    if (redo) editor.commands.redo(); else editor.commands.undo();
    if (destroyed) editor.view.focus();
    else field.resetUndo();
  };
  const onBeforeInput = (event: Event) => {
    event.stopPropagation();
    const type = (event as InputEvent).inputType;
    if (type === "historyUndo" || type === "historyRedo") {
      event.preventDefault();
      event.stopImmediatePropagation();
      history(type === "historyRedo");
    }
  };
  const onKey = (rawEvent: Event) => {
    const event = rawEvent as KeyboardEvent;
    if (event.isComposing) return;
    const key = event.key.toLowerCase();
    if ((event.ctrlKey || event.metaKey) && (key === "z" || key === "y")) {
      event.preventDefault(); event.stopImmediatePropagation();
      history(key === "y" || event.shiftKey);
    } else if (event.key === "Escape" || ((event.ctrlKey || event.metaKey) && event.key === "Enter")) {
      event.preventDefault(); event.stopImmediatePropagation();
      exit(1, event.key === "Escape");
    } else if (event.target === dom && event.key === "Enter") {
      event.preventDefault(); event.stopPropagation(); field.focus();
    }
    // Backspace belongs to MathLive while editing; do not convert/delete the node.
  };
  const onMoveOut = (event: Event) => {
    event.preventDefault(); event.stopPropagation();
    const direction = (event as CustomEvent<{ direction: string }>).detail?.direction;
    exit(direction === "backward" || direction === "left" || direction === "upward" ? -1 : 1);
  };
  // MathLive 0.111.4 throws if menuItems is assigned before connectedCallback
  // creates its internal mathfield. Configure mount-only APIs after its mount
  // event, never while ProseMirror is constructing this detached node view.
  const onMount = () => { if (!destroyed) { field.menuItems = []; field.resetUndo(); } };
  const onFocus = () => { field.resetUndo(); boundary(); select(); };
  const onBlur = () => { if (!destroyed) boundary(); };
  dom.addEventListener("keydown", onKey, true);
  field.addEventListener("mount", onMount);
  field.addEventListener("input", onInput);
  field.addEventListener("beforeinput", onBeforeInput);
  field.addEventListener("move-out", onMoveOut);
  field.addEventListener("focus", onFocus);
  field.addEventListener("blur", onBlur);

  return {
    dom,
    stopEvent: (event: Event) => event.target !== dom || event.type === "keydown",
    ignoreMutation: () => true,
    selectNode: () => dom.classList.add("ProseMirror-selectednode"),
    deselectNode: () => dom.classList.remove("ProseMirror-selectednode"),
    update(updated: ProseMirrorNode) {
      if (updated.type !== node.type) return false;
      node = updated;
      if (field.value !== node.attrs.latex) {
        syncing = true;
        const caret = field.position;
        const selection = field.selection;
        field.setValue(node.attrs.latex, { silenceNotifications: true });
        if (selection) {
          const clamp = (offset: number) => Math.max(0, Math.min(offset, field.lastOffset));
          field.selection = {
            ranges: selection.ranges.map(([from, to]) => [clamp(from), clamp(to)]),
            direction: selection.direction,
          };
        } else field.position = Math.min(caret, field.lastOffset);
        field.resetUndo();
        syncing = false;
      }
      return true;
    },
    destroy() {
      destroyed = true;
      dom.removeEventListener("keydown", onKey, true);
      field.removeEventListener("mount", onMount);
      field.removeEventListener("input", onInput);
      field.removeEventListener("beforeinput", onBeforeInput);
      field.removeEventListener("move-out", onMoveOut);
      field.removeEventListener("focus", onFocus);
      field.removeEventListener("blur", onBlur);
    },
  };
}

function equationNode(name: string, inline: boolean) {
  return Node.create({
    name, inline, group: inline ? "inline" : "block", atom: true, selectable: true,
    addAttributes: () => ({ latex: { default: "" }, id: { default: null } }),
    parseHTML: () => [{ tag: `${inline ? "span" : "div"}[data-equation="${name}"]`,
      getAttrs: element => ({ latex: (element as HTMLElement).getAttribute("data-latex") ?? "" }) }],
    renderHTML: ({ node }) => [inline ? "span" : "div", { "data-equation": name, "data-latex": node.attrs.latex }, node.attrs.latex],
    renderText: ({ node }) => node.attrs.latex,
    addNodeView: () => equationNodeView,
  });
}
const EquationKeys = Extension.create({
  name: "equationPrototypeKeys", priority: 1100,
  addKeyboardShortcuts() {
    const adjacent = (direction: -1 | 1) => {
      const { selection } = this.editor.state;
      if (!(selection instanceof TextSelection) || !selection.empty || this.editor.view.composing) return false;
      const node = direction < 0 ? selection.$from.nodeBefore : selection.$from.nodeAfter;
      if (!isEquation(node)) return false;
      this.editor.view.dispatch(this.editor.state.tr.setSelection(NodeSelection.create(this.editor.state.doc,
        direction < 0 ? selection.from - node!.nodeSize : selection.from)));
      return true;
    };
    return {
      Enter: () => focusSelectedEquation(this.editor),
      ArrowLeft: () => adjacent(-1), ArrowRight: () => adjacent(1),
      // Provisional select-then-delete boundary behavior, not PD-06 adoption.
      Backspace: () => adjacent(-1), Delete: () => adjacent(1),
    };
  },
});
export const equationExtensions = [equationNode("inlineEquation", true), equationNode("displayEquation", false), EquationKeys];
