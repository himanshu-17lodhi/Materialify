import IconHost from '@/main';
import {
  DecorationSet,
  EditorView,
  ViewPlugin,
  ViewUpdate,
} from '@codemirror/view';
import { buildLinkDecorations } from '@/editor/live-preview/decorations';

export const buildIconInLinksPlugin = (plugin: IconHost) => {
  return ViewPlugin.fromClass(
    class {
      decorations: DecorationSet;
      plugin: IconHost;

      constructor(view: EditorView) {
        this.plugin = plugin;
        this.decorations = buildLinkDecorations(view, plugin);
      }

      destroy() {}

      update(update: ViewUpdate) {
        if (update.docChanged || update.viewportChanged) {
          this.decorations = buildLinkDecorations(update.view, this.plugin);
        }
      }
    },
    {
      decorations: (v) => v.decorations,
    },
  );
};
