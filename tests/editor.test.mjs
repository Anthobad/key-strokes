import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Window } from 'happy-dom';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const window = new Window();
for (const key of ['window', 'document', 'navigator', 'Node', 'HTMLElement', 'Element', 'MutationObserver', 'getComputedStyle', 'requestAnimationFrame', 'cancelAnimationFrame']) {
  const value = key === 'window' ? window : window[key];
  Object.defineProperty(globalThis, key, { configurable: true, value: typeof value === 'function' && key.includes('AnimationFrame') ? value.bind(window) : value });
}
const { Editor } = await import('@tiptap/core');
const { editorExtensions } = await import('../src/editor/extensions.ts');
const { closeHistory } = await import('@tiptap/pm/history');

function setup(t, content) {
  const element = document.createElement('div');
  document.body.append(element);
  const editor = new Editor({ element, extensions: editorExtensions, content,
    enableInputRules: false, enablePasteRules: false });
  t.after(() => { editor.destroy(); element.remove(); });
  return editor;
}
function key(editor, name, extra = {}) {
  const event = new window.KeyboardEvent('keydown', { key: name, bubbles: true, cancelable: true, ...extra });
  editor.view.dom.dispatchEvent(event);
  return event.defaultPrevented;
}
function boundary(editor) {
  editor.commands.command(({tr}) => { closeHistory(tr); return true; });
}
function cells(editor) {
  const result = [];
  editor.state.doc.descendants((node, pos) => {
    if (node.type.name === 'tableCell') result.push(pos + 2);
  });
  return result;
}

test('table keyboard navigation, final-cell row insertion and undo', t => {
  const editor = setup(t);
  editor.commands.insertTable({ rows: 2, cols: 3, withHeaderRow: false });
  let positions = cells(editor);
  editor.commands.setTextSelection(positions[0]);
  assert.ok(key(editor, 'Tab'));
  assert.equal(editor.state.selection.from, positions[1]);
  assert.ok(key(editor, 'Tab', { shiftKey: true }));
  assert.equal(editor.state.selection.from, positions[0]);
  editor.commands.setTextSelection(positions.at(-1));
  boundary(editor);
  assert.ok(key(editor, 'Tab'));
  positions = cells(editor);
  assert.equal(positions.length, 9);
  assert.equal(editor.state.selection.from, positions[6]);
  assert.ok(editor.commands.undo());
  assert.equal(cells(editor).length, 6);
  assert.ok(editor.commands.redo());
  assert.equal(cells(editor).length, 9);
});

test('Ctrl+Enter exits a table at document end, reuses following paragraphs', t => {
  const editor = setup(t);
  editor.commands.insertTable({ rows: 2, cols: 3, withHeaderRow: false });
  editor.commands.setTextSelection(cells(editor)[0]);
  assert.ok(key(editor, 'Enter', { ctrlKey: true }));
  assert.equal(editor.state.selection.$from.parent.type.name, 'paragraph');
  assert.equal(editor.state.selection.$from.depth, 1);
  const count = editor.state.doc.childCount;
  editor.commands.insertContent('After table');
  editor.commands.setTextSelection(cells(editor)[0]);
  key(editor, 'Enter', { ctrlKey: true });
  assert.equal(editor.state.doc.childCount, count);
  assert.equal(editor.state.selection.$from.parent.textContent, 'After table');
});

test('code indentation/outdent covers whole selected lines and shares history', t => {
  const editor = setup(t, {type:'doc', content:[{type:'codeBlock',content:[{type:'text',text:'one\ntwo'}]}]});
  editor.commands.setTextSelection({from:2,to:7});
  assert.ok(key(editor, 'Tab'));
  assert.equal(editor.state.doc.firstChild.textContent, '  one\n  two');
  assert.ok(key(editor, 'Tab', {shiftKey:true}));
  assert.equal(editor.state.doc.firstChild.textContent, 'one\ntwo');
  editor.commands.setTextSelection(1);
  key(editor, 'Tab');
  assert.equal(editor.state.doc.firstChild.textContent, '  one\ntwo');
  key(editor, 'Tab', {shiftKey:true});
  assert.equal(editor.state.doc.firstChild.textContent, 'one\ntwo');
  assert.ok(key(editor, 'Enter', {ctrlKey:true}));
  assert.equal(editor.state.selection.$from.depth, 1);
  assert.equal(editor.state.selection.$from.parent.type.name, 'paragraph');
});

test('single undo history restores text, table and inert code edits in reverse order', t => {
  const editor = setup(t);
  editor.commands.insertContent('Before');
  boundary(editor);
  editor.commands.insertTable({rows:2,cols:3,withHeaderRow:false});
  boundary(editor);
  editor.commands.insertContent('Cell');
  key(editor, 'Enter', {ctrlKey:true});
  boundary(editor);
  editor.commands.setCodeBlock();
  boundary(editor);
  const source = '<script>globalThis.codeWasExecuted = true</script>';
  editor.commands.insertContent({type:'text',text:source});
  assert.equal(editor.state.selection.$from.parent.textContent,source);
  assert.equal(globalThis.codeWasExecuted,undefined);
  const final = editor.getJSON();
  for(let i=0;i<6;i++) assert.ok(editor.commands.undo());
  assert.equal(editor.state.doc.textContent,'');
  for(let i=0;i<6;i++) assert.ok(editor.commands.redo());
  assert.deepEqual(editor.getJSON(),final);
  assert.equal(globalThis.codeWasExecuted,undefined);
});

test('format shortcuts remain functional and object handlers ignore prose', t => {
  const editor = setup(t, '<p>Text</p>');
  editor.commands.setTextSelection({from:1,to:5});
  assert.ok(key(editor, 'b', {ctrlKey:true}));
  assert.ok(key(editor, 'i', {ctrlKey:true}));
  assert.equal(editor.state.doc.firstChild.firstChild.marks.length,2);
  assert.equal(key(editor, 'Tab'),false);
});

test('code selection ending at line start excludes next line; outdent preserves text', t => {
  const editor = setup(t, {type:'doc',content:[{type:'codeBlock',content:[{type:'text',text:'one\ntwo'}]}]});
  editor.commands.setTextSelection({from:1,to:5});
  key(editor, 'Tab');
  assert.equal(editor.state.doc.firstChild.textContent,'  one\ntwo');
  key(editor, 'Tab', {shiftKey:true});
  assert.equal(editor.state.doc.firstChild.textContent,'one\ntwo');
  editor.commands.setTextSelection(6);
  assert.ok(key(editor,'Tab',{shiftKey:true}));
  assert.equal(editor.state.doc.firstChild.textContent,'one\ntwo');
});

test('code Ctrl+Enter preserves following prose and code is rendered as text', t => {
  const editor = setup(t, {type:'doc',content:[
    {type:'codeBlock',content:[{type:'text',text:'<script>alert(1)</script>'}]},
    {type:'paragraph',content:[{type:'text',text:'Keep me'}]},
  ]});
  editor.commands.setTextSelection(3);
  key(editor,'Enter',{ctrlKey:true});
  assert.equal(editor.state.doc.childCount,2);
  assert.equal(editor.state.selection.$from.parent.textContent,'Keep me');
  assert.equal(editor.view.dom.querySelector('script'),null);
  assert.equal(editor.view.dom.querySelector('code').textContent,'<script>alert(1)</script>');
});

const { undoDepth, redoDepth } = await import('@tiptap/pm/history');

test('history investigation: typing groups at 500ms and retains a bounded event window', t => {
  const editor = setup(t);
  const historyExtension = editor.extensionManager.extensions.find(extension => extension.name === 'undoRedo');
  assert.equal(historyExtension.options.depth,100);
  assert.equal(historyExtension.options.newGroupDelay,500);
  for (const [text,time] of [['a',1000],['b',1200],['c',1801]]) {
    editor.view.dispatch(editor.state.tr.insertText(text).setTime(time));
  }
  assert.equal(undoDepth(editor.state),2);
  editor.commands.undo();
  assert.equal(editor.state.doc.textContent,'ab');
  editor.commands.undo();
  assert.equal(editor.state.doc.textContent,'');
  for(let i=0;i<145;i++) {
    boundary(editor);
    editor.commands.insertContent('x');
  }
  assert.equal(undoDepth(editor.state),103); // depth 100 + batching slack (up to 20)
  let count=0;
  while(editor.commands.undo()) count++;
  assert.equal(count,103);
  assert.equal(editor.state.doc.textContent.length,42);
});

test('history investigation: React rerenders and focus/options updates retain editor and history', async t => {
  const { createElement, act } = await import('react');
  const { createRoot } = await import('react-dom/client');
  const { useEditor, EditorContent } = await import('@tiptap/react');
  globalThis.IS_REACT_ACT_ENVIRONMENT = true;
  const element = document.createElement('div');
  document.body.append(element);
  const root = createRoot(element);
  let editor;
  function Harness({ revision }) {
    // Match App's inline options and default empty dependency list.
    editor = useEditor({ extensions:editorExtensions,
      content:{type:'doc',content:[{type:'paragraph'}]},
      editorProps:{attributes:{'data-revision':String(revision)}},
      enableInputRules:false, enablePasteRules:false });
    return createElement(EditorContent,{editor});
  }
  try {
    await act(async () => { root.render(createElement(Harness,{revision:0})); });
    const original=editor;
    await act(async () => { editor.commands.insertContent('Keep history'); });
    const json=editor.getJSON(), depth=undoDepth(editor.state);
    await act(async () => { root.render(createElement(Harness,{revision:1})); });
    assert.equal(editor,original);
    assert.deepEqual(editor.getJSON(),json);
    assert.equal(undoDepth(editor.state),depth);
    editor.view.dom.focus();
    editor.view.dom.blur();
    editor.view.dom.focus();
    assert.equal(undoDepth(editor.state),depth);
    await act(async () => { editor.commands.undo(); });
    assert.equal(editor.state.doc.textContent,'');
    const redoCount=redoDepth(editor.state);
    await act(async () => { root.render(createElement(Harness,{revision:2})); });
    assert.equal(redoDepth(editor.state),redoCount);
    await act(async () => { editor.commands.redo(); });
    assert.deepEqual(editor.getJSON(),json);
  } finally {
    await act(async () => { root.unmount(); });
    element.remove();
    globalThis.IS_REACT_ACT_ENVIRONMENT = false;
  }
});

const { canRunTableAction, runTableAction, tableActions } = await import('../src/editor/prototypeTableActions.ts');
const { CellSelection, selectedRect } = await import('@tiptap/pm/tables');

for (const {command} of tableActions) {
  test(`table action ${command} is separate from typing and restores deleted content`, t => {
    const editor=setup(t);
    assert.equal(canRunTableAction(editor,command),false);
    assert.equal(runTableAction(editor,command),false);
    editor.commands.insertTable({rows:2,cols:3,withHeaderRow:false});
    editor.commands.setTextSelection(cells(editor)[0]);
    editor.commands.insertContent('Preserve cell');
    const before=editor.getJSON();
    const beforeDepth=undoDepth(editor.state);
    assert.ok(runTableAction(editor,command));
    assert.equal(undoDepth(editor.state),beforeDepth+1);
    const changed=editor.getJSON();
    assert.notDeepEqual(changed,before);
    const rect=selectedRect(editor.state);
    assert.equal(rect.map.height,command==='addRowBefore'||command==='addRowAfter'?3:command==='deleteRow'?1:2);
    assert.equal(rect.map.width,command==='addColumnBefore'||command==='addColumnAfter'?4:command==='deleteColumn'?2:3);
    editor.commands.insertContent('Later');
    editor.commands.undo();
    assert.deepEqual(editor.getJSON(),changed);
    editor.commands.undo();
    assert.deepEqual(editor.getJSON(),before);
    editor.commands.redo();
    assert.deepEqual(editor.getJSON(),changed);
    editor.commands.redo();
    assert.ok(editor.state.doc.textContent.includes('Later'));
  });
}

test('last row/column and full-range deletion are guarded without losing content or history',t=>{
  const editor=setup(t);
  editor.commands.insertTable({rows:2,cols:2,withHeaderRow:false});
  const positions=cells(editor);
  editor.view.dispatch(editor.state.tr.setSelection(CellSelection.create(editor.state.doc,positions[0]-2,positions.at(-1)-2)));
  const before=editor.getJSON(), depth=undoDepth(editor.state);
  for(const action of ['deleteRow','deleteColumn']) {
    assert.equal(canRunTableAction(editor,action),false);
    assert.equal(runTableAction(editor,action),false);
  }
  assert.deepEqual(editor.getJSON(),before);
  assert.equal(undoDepth(editor.state),depth);
  editor.commands.setTextSelection(positions[0]);
  assert.ok(runTableAction(editor,'deleteRow'));
  assert.ok(runTableAction(editor,'deleteColumn'));
  editor.commands.insertContent('Last cell');
  const last=editor.getJSON();
  assert.equal(runTableAction(editor,'deleteRow'),false);
  assert.equal(runTableAction(editor,'deleteColumn'),false);
  assert.deepEqual(editor.getJSON(),last);
  assert.equal(editor.state.selection.$from.parent.type.name,'paragraph');
  assert.ok(key(editor,'Tab')); // last cell can still grow another row
  assert.equal(selectedRect(editor.state).map.height,2);
  assert.ok(key(editor,'Tab',{shiftKey:true}));
  assert.ok(key(editor,'Enter',{ctrlKey:true}));
  assert.equal(editor.state.selection.$from.depth,1);
});

// Simulated MathLive API for adapter/transaction tests only. Real MathLive is
// not covered by this test double; browser checks were not run.
class TestEquationField extends window.HTMLElement {
  value = '';
  position = 0;
  resets = 0;
  set menuItems(_items) { if (!this.isConnected) throw new Error('Mathfield not mounted'); }
  connectedCallback() { this.dispatchEvent(new window.Event('mount')); }
  get lastOffset() { return this.value.length; }
  setValue(value) { this.value = value; }
  resetUndo() { this.resets++; }
}
window.customElements.define('math-field', TestEquationField);
// Happy DOM emits selectionchange synchronously while ProseMirror writes a DOM
// range; browsers defer it. These adapter tests drive selection via transactions
// and suppress that simulated feedback. Native selection belongs to browser tests.
document.addEventListener('selectionchange', event => event.stopImmediatePropagation(), true);
const { insertEquation } = await import('../src/editor/equationPrototype.ts');
const { NodeSelection, TextSelection } = await import('@tiptap/pm/state');
function equationFields(editor) { return [...editor.view.dom.querySelectorAll('math-field')]; }
function mathInput(field,latex) {
  field.value=latex;
  field.dispatchEvent(new window.InputEvent('input',{bubbles:true,inputType:'insertText'}));
}
function mathKey(field,key,extra={}) {
  const event=new window.KeyboardEvent('keydown',{key,bubbles:true,cancelable:true,...extra});
  field.dispatchEvent(event);
  return event.defaultPrevented;
}

test('inline equation insertion retains selected prose/marks and LaTeX JSON',t=>{
  const editor=setup(t,'<p>Before <strong>selected</strong> after</p>');
  const before=editor.getJSON();
  editor.commands.setTextSelection({from:8,to:16});
  assert.ok(insertEquation(editor,false));
  assert.ok(editor.state.selection instanceof NodeSelection);
  assert.equal(editor.state.doc.textContent,'Before selected after');
  const field=equationFields(editor)[0];
  mathInput(field,String.raw`\frac{x}{2}`);
  const final=editor.getJSON();
  assert.equal(final.content[0].content.find(node=>node.type==='inlineEquation').attrs.latex,String.raw`\frac{x}{2}`);
  assert.deepEqual(editor.schema.nodeFromJSON(final).toJSON(),final);
  assert.ok(field.resets>0);
  editor.commands.undo(); // equation edit, insertion stays
  assert.equal(equationFields(editor)[0].value,'');
  editor.commands.undo();
  assert.deepEqual(editor.getJSON(),before);
  editor.commands.redo(); editor.commands.redo();
  assert.deepEqual(editor.getJSON(),final);
});

test('display insertion splits prose without deleting selection; exit is editable and isolated',t=>{
  const editor=setup(t,'<p>Before after</p>');
  editor.commands.setTextSelection({from:2,to:8});
  assert.ok(insertEquation(editor,true));
  assert.equal(editor.state.doc.childCount,3);
  assert.equal(editor.state.doc.child(0).textContent,'Before ');
  assert.equal(editor.state.doc.child(2).textContent,'after');
  const field=equationFields(editor)[0];
  mathInput(field,'x+1');
  assert.ok(mathKey(field,'Enter',{ctrlKey:true}));
  assert.equal(editor.state.selection.$from.parent.textContent,'after');
  editor.commands.insertContent('Keep ');
  assert.equal(editor.state.doc.lastChild.textContent,'Keep after');
  editor.commands.undo();
  assert.equal(editor.state.doc.lastChild.textContent,'after');
  editor.commands.undo();
  assert.equal(equationFields(editor)[0].value,'');
});

test('equation history keys and beforeinput route to document; escape, Enter and move-out preserve text',t=>{
  const editor=setup(t,'<p>left right</p>');
  editor.commands.setTextSelection(6);
  insertEquation(editor,false);
  let field=equationFields(editor)[0];
  mathInput(field,'a+b');
  assert.ok(mathKey(field,'z',{ctrlKey:true}));
  assert.equal(field.value,'');
  assert.ok(mathKey(field,'z',{ctrlKey:true,shiftKey:true}));
  assert.equal(field.value,'a+b');
  const event=new window.InputEvent('beforeinput',{inputType:'historyUndo',bubbles:true,cancelable:true});
  field.dispatchEvent(event);
  assert.ok(event.defaultPrevented);
  assert.equal(field.value,'');
  editor.commands.redo();
  const json=editor.getJSON();
  assert.equal(mathKey(field,'Backspace'),false); // MathLive owns ordinary deletion
  assert.deepEqual(editor.getJSON(),json);
  assert.ok(mathKey(field,'Escape'));
  assert.ok(editor.state.selection instanceof NodeSelection);
  assert.ok(key(editor,'Enter'));
  field=equationFields(editor)[0];
  field.dispatchEvent(new window.CustomEvent('move-out',{detail:{direction:'backward'},bubbles:true,cancelable:true}));
  assert.ok(editor.state.selection instanceof TextSelection);
  assert.equal(editor.state.doc.nodeAt(editor.state.selection.from).type.name,'inlineEquation');
  assert.equal(editor.state.doc.textContent,'left right');
  assert.ok(key(editor,'ArrowRight'));
  assert.ok(editor.state.selection instanceof NodeSelection);
});

test('equation in a cell shares history with table structure and inert code; code insertion is guarded',t=>{
  const editor=setup(t);
  editor.commands.insertTable({rows:2,cols:2,withHeaderRow:false});
  editor.commands.setTextSelection(cells(editor)[0]);
  insertEquation(editor,false);
  mathInput(equationFields(editor)[0],'y^2');
  const withEquation=editor.getJSON();
  mathKey(equationFields(editor)[0],'Enter',{ctrlKey:true});
  assert.equal(editor.state.selection.$from.depth,4);
  assert.ok(runTableAction(editor,'addColumnAfter'));
  editor.commands.undo();
  assert.deepEqual(editor.getJSON(),withEquation);
  editor.commands.undo();
  assert.equal(equationFields(editor)[0].value,'');
  editor.commands.redo(); editor.commands.redo();
  key(editor,'Enter',{ctrlKey:true}); // table exit
  boundary(editor);
  editor.commands.setCodeBlock();
  const code=editor.getJSON();
  assert.equal(insertEquation(editor,false),false);
  assert.deepEqual(editor.getJSON(),code);
});

test('actual MathLive SSR parser renders LaTeX without turning the source into an image',async()=>{
  const { convertLatexToMarkup }=await import('mathlive');
  const source=String.raw`\frac{x+1}{2}=y^2`;
  const markup=convertLatexToMarkup(source);
  assert.ok(markup.includes('ML__'));
  assert.ok(markup.includes('x'));
  assert.ok(!markup.includes('<img'));
});

test('equation boundary Backspace selects provisionally before deleting; undo restores source',t=>{
  const editor=setup(t,'<p>Before after</p>');
  editor.commands.setTextSelection(8);
  insertEquation(editor,false);
  const field=equationFields(editor)[0];
  mathInput(field,'x+2');
  mathKey(field,'Enter',{ctrlKey:true});
  const before=editor.getJSON();
  assert.ok(key(editor,'Backspace'));
  assert.ok(editor.state.selection instanceof NodeSelection);
  assert.deepEqual(editor.getJSON(),before);
  boundary(editor);
  assert.ok(key(editor,'Backspace'));
  assert.equal(equationFields(editor).length,0);
  assert.equal(editor.state.doc.textContent,'Before after');
  editor.commands.undo();
  assert.deepEqual(editor.getJSON(),before);
});

test('display equation at document end creates a paragraph on exit and supports undo',t=>{
  const editor=setup(t);
  insertEquation(editor,true);
  mathInput(equationFields(editor)[0],'a=b');
  const before=editor.getJSON();
  mathKey(equationFields(editor)[0],'Enter',{ctrlKey:true});
  assert.equal(editor.state.selection.$from.parent.type.name,'paragraph');
  assert.equal(editor.state.doc.lastChild.type.name,'paragraph');
  editor.commands.undo();
  assert.deepEqual(editor.getJSON(),before);
});

for (const display of [false,true]) {
test(`${display ? 'display' : 'inline'} equation insertion never schedules document focus after focusing the math field`,t=>{
  const editor=setup(t,'<p>Before after</p>');
  editor.commands.setTextSelection(8);
  const scheduled=[];
  const originalFrame=globalThis.requestAnimationFrame;
  Object.defineProperty(globalThis,"requestAnimationFrame",{configurable:true,value:callback=>{ scheduled.push(callback);return scheduled.length; }});
  const originalFocus=editor.view.focus.bind(editor.view);
  let documentFocusCalls=0;
  editor.view.focus=()=>{ documentFocusCalls++;originalFocus(); };
  try {
    assert.ok(insertEquation(editor,display));
    const field=equationFields(editor)[0];
    assert.equal(document.activeElement,field);
    for(const callback of scheduled) callback(0);
    assert.equal(documentFocusCalls,0,'a deferred document focus steals MathLive focus and exposes the selected atom to typing');
    assert.equal(document.activeElement,field);
    assert.equal(editor.state.doc.textContent,'Before after');
  } finally { Object.defineProperty(globalThis,"requestAnimationFrame",{configurable:true,value:originalFrame}); }
});

}

test('math field remains editable inside a noneditable wrapper and input stays in its adapter',t=>{
  const editor=setup(t,'<p>Keep this text</p>');
  editor.commands.setTextSelection(5);
  insertEquation(editor,false);
  const field=equationFields(editor)[0];
  assert.equal(field.getAttribute('contenteditable'),'true');
  assert.equal(field.parentElement.getAttribute('contenteditable'),'false');
  let escapedInputs=0;
  const observed=()=>escapedInputs++;
  editor.view.dom.addEventListener('input',observed);
  editor.view.dom.addEventListener('beforeinput',observed);
  const before=editor.state.doc.textContent;
  field.dispatchEvent(new window.InputEvent('beforeinput',{inputType:'insertText',bubbles:true,cancelable:true}));
  mathInput(field,'x+1');
  assert.equal(escapedInputs,0);
  assert.equal(editor.state.doc.textContent,before);
  assert.equal(editor.getJSON().content[0].content.find(node=>node.type==='inlineEquation').attrs.latex,'x+1');
});


test('actual MathLive lifecycle, editability and input transactions preserve both sides of insertion',()=>{
  const fixture=new URL('./fixtures/mathlive-lifecycle.mjs',import.meta.url);
  const result=execFileSync(process.execPath,['--experimental-strip-types',fileURLToPath(fixture)],{
    encoding:'utf8',timeout:10000,
  });
  assert.match(result,/PASS: actual MathLive mounts/);
});
