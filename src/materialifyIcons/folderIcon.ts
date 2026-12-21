import IconizePlugin from '@/main';
import { iconExists, parseIconId } from './iconId';

const OpenPrefix = 'Open';

export const resolveFolderIcon = (
  plugin: IconizePlugin,
  iconId: string,
  isOpen: boolean,
): string => {
  const parsed = parseIconId(iconId);
  if (!parsed) return iconId;

  const isAlreadyOpen = parsed.normalizedId.endsWith(OpenPrefix);
  const baseIconId = isAlreadyOpen
    ? parsed.normalizedId.substring(
        0,
        parsed.normalizedId.length - OpenPrefix.length,
      )
    : parsed.normalizedId;

  if (isOpen) {
    const openIconId = `${baseIconId}${OpenPrefix}`;
    if (iconExists(plugin, openIconId)) return openIconId;
  }
  return baseIconId;
};
