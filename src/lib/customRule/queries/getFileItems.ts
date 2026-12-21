import { FileItem } from '@/types/obsidian';
import IconizePlugin from '@/main';
import { CustomRule } from '@/settings/data';
import isApplicable from '../matching/isApplicable';

export default async function getFileItems(
  plugin: IconizePlugin,
  rule: CustomRule,
): Promise<FileItem[]> {
  const result: FileItem[] = [];
  for (const fileExplorer of plugin.getRegisteredFileExplorers()) {
    const files = Object.values(fileExplorer.fileItems || {});
    for (const fileItem of files) {
      if (await isApplicable(plugin, rule, fileItem.file.path)) {
        result.push(fileItem);
      }
    }
  }
  return result;
}
