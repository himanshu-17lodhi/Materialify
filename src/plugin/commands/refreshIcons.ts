import IconHost from '@/main';
import * as materialIconTheme from '@/materialifyIcons';

export function register(plugin: IconHost): void {
  plugin.addCommand({
    id: 'refresh-automatic-icons',
    name: 'Refresh automatic Material icons',
    callback: () => {
      for (const fileExplorer of plugin.getRegisteredFileExplorers()) {
        materialIconTheme.applyAutomaticIconsToExplorer(plugin, fileExplorer);
      }
    },
  });
}
