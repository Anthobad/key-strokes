// Actual MathLive browser component in Happy DOM, in an isolated Node process.
// This checks lifecycle/API compatibility, not browser layout or native input.
import assert from 'node:assert/strict';
import { Window } from 'happy-dom';
const window = new Window({ url:'http://localhost:1420' });
for (const name of ['window','document','navigator','HTMLElement','Element','Node','Document','DocumentFragment','ShadowRoot','MutationObserver','CSSStyleSheet','CustomEvent','Event','EventTarget','InputEvent','KeyboardEvent','DOMRect','Range','customElements','getComputedStyle','requestAnimationFrame','cancelAnimationFrame','ResizeObserver','IntersectionObserver','matchMedia']) {
  const value = name === 'window' ? window : window[name];
  if (value) Object.defineProperty(globalThis,name,{ configurable:true,
    value: typeof value === 'function' && ['getComputedStyle','requestAnimationFrame','cancelAnimationFrame','matchMedia'].includes(name) ? value.bind(window) : value });
}
// Happy DOM lacks FontFaceSet. MathLive needs its readiness promise; rendering
// metrics and font loading are intentionally not asserted in this fixture.
const fonts = new Set();
fonts.ready=Promise.resolve(fonts);
fonts.check=()=>true;
fonts.load=()=>Promise.resolve([]);
Object.defineProperty(document,'fonts',{ configurable:true,value:fonts });
const { MathfieldElement } = await import(new URL('./mathlive.mjs',import.meta.resolve('mathlive')).href);
MathfieldElement.fontsDirectory=null;
MathfieldElement.soundsDirectory=null;
MathfieldElement.computeEngine=null;
const { Editor } = await import('@tiptap/core');
const { editorExtensions } = await import('../../src/editor/extensions.ts');
const { insertEquation } = await import('../../src/editor/equationPrototype.ts');
const errors=[];
window.addEventListener('error',event=>errors.push(event.error ?? event.message));
const editors=[];
try {
  for (const display of [false,true]) {
    const host=document.createElement('div');
    document.body.append(host);
    const editor=new Editor({ element:host,extensions:editorExtensions,content:{type:'doc',content:[{type:'paragraph',content:[{type:'text',text:'before  after'}]}]},enableInputRules:false,enablePasteRules:false });
    editors.push(editor);
    editor.commands.setTextSelection(8);
    assert.equal(insertEquation(editor,display),true);
    await new Promise(resolve=>setTimeout(resolve,10));
    const field=host.querySelector('math-field');
    assert.ok(field instanceof MathfieldElement);
    assert.equal(field.hasEditableContent,true,'MathLive must remain editable');
    assert.equal(field.parentElement.contentEditable,'false');
    assert.deepEqual(field.menuItems,[],'menu configuration runs after MathLive mounts');
    assert.equal(editor.state.doc.textContent,'before  after');
    assert.ok(host.textContent.includes('before'),'rendered prose before insertion survives');
    assert.ok(host.textContent.includes('after'),'rendered prose after insertion survives');
    assert.ok(field.executeCommand(['insert','x+1']));
    await new Promise(resolve=>setTimeout(resolve,10));
    assert.equal(field.value,'x+1');
    let equation;
    editor.state.doc.descendants(node=>{if(node.type.name.endsWith('Equation')) equation=node;});
    assert.equal(equation.attrs.latex,'x+1','actual MathLive input reaches document transactions');
    assert.equal(editor.state.doc.textContent,'before  after');
    field.executeCommand('deleteBackward');
    await new Promise(resolve=>setTimeout(resolve,10));
    assert.notEqual(field.value,'x+1');
    assert.equal(editor.state.doc.textContent,'before  after');
    const final=editor.getJSON();
    const source=field.value;
    assert.ok(editor.commands.undo());
    assert.ok(editor.commands.redo());
    assert.deepEqual(editor.getJSON(),final);
    assert.equal(field.value,source,'document redo restores real MathLive source');
  }
  assert.deepEqual(errors,[]);
  console.log('PASS: actual MathLive mounts, remains editable, configures menus, edits/deletes and preserves surrounding prose for inline/display equations');
} finally {
  for(const editor of editors) editor.destroy();
  await window.happyDOM.abort();
}
