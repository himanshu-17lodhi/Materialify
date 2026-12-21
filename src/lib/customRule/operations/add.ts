import { CustomRule } from '@/settings/data';
import isApplicable from '../matching/isApplicable';
import IconizePlugin from '@/main';
import { TAbstractFile } from 'obsidian';
import { IconCache } from '@/lib/iconCache';
import dom from '@/utils/dom';

export default async function add(
  plugin: IconizePlugin,
  rule: CustomRule,
  file: TAbstractFile,
  container?: HTMLElement,
): Promise<boolean> {
  if (container && dom.doesElementHasIconNode(container)) {
    return false;
  }

  // Checks if the file or directory already has an icon.
  const hasIcon = plugin.getIconNameFromPath(file.path);
  if (hasIcon) {
    return false;
  }

  const doesMatch = await isApplicable(plugin, rule, file.path);
  if (doesMatch) {
    IconCache.getInstance().set(file.path, {
      iconNameWithPrefix: rule.icon,
      inCustomRule: true,
    });
    dom.createIconNode(plugin, file.path, rule.icon, {
      color: rule.color,
      container,
    });
    return true;
  }

  return false;
}
