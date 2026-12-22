import IconizePlugin from '@/main';
import dom from '@/utils/dom';
import svg from '@/utils/svg';
import icon from '@/lib/icon';
import { EventEmitter } from '@/events/emitter';
import { Icon } from '@/engine';

export { AllIconsLoadedEvent } from '@/events/event-types';

export default interface IconizeAPI {
  getEventEmitter(): EventEmitter;
  getIconByName(iconNameWithPrefix: string): Icon | null;
  getIconByPath(path: string): Icon | string | null;
  getIconNameByPath(path: string): string | undefined;
  setIconForNode(iconName: string, node: HTMLElement, color?: string): void;
  doesElementHasIconNode: typeof dom.doesElementHasIconNode;
  getIconFromElement: typeof dom.getIconFromElement;
  removeIconInNode: typeof dom.removeIconInNode;
  removeIconInPath: typeof dom.removeIconInPath;
  util: {
    dom: typeof dom;
    svg: typeof svg;
  };
  version: {
    current: string;
  };
}

export function getApi(plugin: IconizePlugin): IconizeAPI {
  return {
    getEventEmitter: () => plugin.getEventEmitter(),
    getIconByName: (iconNameWithPrefix: string) =>
      icon.getIconByName(plugin, iconNameWithPrefix),
    getIconByPath: (path: string) => icon.getIconByPath(plugin, path),
    getIconNameByPath: (path: string) => icon.getByPath(plugin, path),
    setIconForNode: (iconName: string, node: HTMLElement, color?: string) =>
      dom.setIconForNode(plugin, iconName, node, { color }),
    doesElementHasIconNode: dom.doesElementHasIconNode,
    getIconFromElement: dom.getIconFromElement,
    removeIconInNode: dom.removeIconInNode,
    removeIconInPath: dom.removeIconInPath,
    util: {
      dom,
      svg,
    },
    version: {
      get current() {
        return plugin.manifest.version;
      },
    },
  };
}
