import { Icon } from '@/engine';
import IconHost from '@/main';

import getByPath from './getByPath';
import getIconByName from './getIconByName';

export default function getIconByPath(
  plugin: IconHost,
  path: string,
): Icon | string | null {
  const iconNameWithPrefix = getByPath(plugin, path);

  if (!iconNameWithPrefix) {
    return null;
  }

  return getIconByName(plugin, iconNameWithPrefix);
}
