import IconService from './lib/service';
import IconizePlugin from './main';

export function getApi(plugin: IconizePlugin): IconService | undefined {
  return plugin.app.plugins.plugins['obsidian-icon-folder']?.api;
}
