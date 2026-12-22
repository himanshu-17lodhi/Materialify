import { fileIcon, folderIcon, folderOpenIcon } from '@/util';

export const iconPackName = 'material-icons';
export const defaultOverrides: Record<string, string> = {
  file: fileIcon,
  folder: folderIcon,
  'folder-open': folderOpenIcon,
  'folder-root': folderIcon,
  'folder-root-open': folderOpenIcon,
};

export const MATERIAL_ICON_PACK_PREFIX = 'Mi';
export const MATERIAL_DEFAULT_ICON_IDS = new Set<string>([
  'MiFile',
  'MiFolder',
  'MiFolderOpen',
  'MiFolderRoot',
  'MiFolderRootOpen',
]);
