import IconService from './lib/service';
import IconHost from './main';

export function getApi(plugin: IconHost): IconService | undefined {
  return plugin.app.plugins.plugins['obsidian-icon-folder']?.api;
}
