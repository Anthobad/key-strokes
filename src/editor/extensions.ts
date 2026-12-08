import { equationExtensions } from "./equationPrototype.ts";
import Document from "@tiptap/extension-document";
import Paragraph from "@tiptap/extension-paragraph";
import Text from "@tiptap/extension-text";
import Bold from "@tiptap/extension-bold";
import Italic from "@tiptap/extension-italic";
import { prototypeObjectExtensions } from "./prototypeObjects.ts";
import { UndoRedo } from "@tiptap/extensions";

// Extend this schema with object nodes and transaction adapters in later M1
// prototypes. Content and undo belong to ProseMirror, not React state.
// Bounded session history: events are typing groups, not individual keys.
export const historyOptions = { depth: 100, newGroupDelay: 500 };

export const editorExtensions = [Document, Paragraph, Text, Bold, Italic, UndoRedo.configure(historyOptions), ...prototypeObjectExtensions, ...equationExtensions];
