import * as core from './core/index.js';
import { BabylonianLibraryElement, VERSION, defineLibrary } from './ui/component.js';

export * from './core/index.js';
export { BabylonianLibraryElement, VERSION, defineLibrary };
export { core };

export const version = VERSION;

if (typeof window !== 'undefined' && typeof customElements !== 'undefined') {
  defineLibrary();
  if (!window.BabylonianLibrary) {
    window.BabylonianLibrary = {
      version: VERSION,
      element: BabylonianLibraryElement,
      define: defineLibrary,
      core,
    };
  }
}
