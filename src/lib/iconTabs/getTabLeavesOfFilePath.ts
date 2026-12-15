import { TabHeaderLeaf } from '@/types/obsidian';
import IconHost from '@/main';
import { getAllOpenedFiles } from '@/util';

export default function getTabLeavesOfFilePath(
  plugin: IconHost,
  path: string,
): TabHeaderLeaf[] {
  const openedFiles = getAllOpenedFiles(plugin);

  const openedFile = openedFiles.filter(
    (openedFile) => openedFile.path === path,
  );

  const leaves = openedFile.map((openedFile) => openedFile.leaf);

  return leaves as TabHeaderLeaf[];
}
