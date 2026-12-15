import IconHost from '@/main';
import * as refreshIcons from './refreshIcons';
import * as setFileIcon from './setFileIcon';

export function registerCommands(plugin: IconHost): void {
  refreshIcons.register(plugin);
  setFileIcon.register(plugin);
}
