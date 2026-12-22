import config from '@/config';
import { Icon } from '@/engine';
import { getNormalizedName, nextIdentifier } from '@/engine/util';
import { logger } from '@/lib/loggerService';
import IconizePlugin, { FolderIconObject } from '@/main';
import dom from '@/utils/dom';

import { Notice } from 'obsidian';

export default async function checkMissingIcons(
  plugin: IconizePlugin,
  data: [string, string | FolderIconObject][],
): Promise<void> {
  const missingIcons: Set<Icon> = new Set();

  const getMissingIcon = (iconNameWithPrefix: string): Icon | null => {
    const iconNextIdentifier = nextIdentifier(iconNameWithPrefix);
    const iconName = iconNameWithPrefix.substring(iconNextIdentifier);
    const iconPrefix = iconNameWithPrefix.substring(0, iconNextIdentifier);

    const iconPack = plugin
      .getIconPackManager()
      .getIconPackByPrefix(iconPrefix);

    if (!iconPack) {
      return null;
    }

    const icon = iconPack.getIcon(iconName);

    if (!icon) {
      logger.error(
        `Icon file with name ${iconNameWithPrefix} could not be found`,
      );
      return null;
    }

    return null;
  };

  for (const rule of plugin.getSettings().rules) {
    const icon = getMissingIcon(rule.icon);
    if (icon) {
      missingIcons.add(icon);
    }
  }

  for (const [, value] of data) {
    const iconNameWithPrefix =
      typeof value === 'object' ? value.iconName : value;

    if (iconNameWithPrefix) {
      const icon = getMissingIcon(iconNameWithPrefix);
      if (icon) {
        missingIcons.add(icon);
      }
    }
  }

  if (missingIcons.size === 0) {
    return;
  }

  new Notice(
    `[${config.PluginName}] Background Check: found missing icons. Adding missing icons...`,
    10000,
  );

  for (const icon of missingIcons) {
    const normalizedName = getNormalizedName(icon.prefix + icon.name);

    const nodesWithIcon = document.querySelectorAll(
      `[${config.attributes.icon}="${normalizedName}"]`,
    );

    nodesWithIcon.forEach((node: HTMLElement) => {
      dom.setIconForNode(plugin, normalizedName, node);
    });
  }

  new Notice(
    `[${config.PluginName}] Background Check: added missing icons`,
    10000,
  );
}
