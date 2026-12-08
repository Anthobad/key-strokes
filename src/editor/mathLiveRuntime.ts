import { MathfieldElement } from "mathlive";
import "mathlive/fonts.css";

// Vite bundles the package fonts referenced by this CSS for offline use.
// No CDN font fetches, sounds, compute-engine imports or calculation menus.
MathfieldElement.fontsDirectory = null;
MathfieldElement.soundsDirectory = null;
MathfieldElement.computeEngine = null;
MathfieldElement.openUrl = () => {};
