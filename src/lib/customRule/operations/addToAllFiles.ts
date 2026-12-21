import IconizePlugin from '@/main';
import { CustomRule } from '@/settings/data';
import { getFileItemTitleEl } from '@/util';
import getFileItems from '../queries/getFileItems';
import add from './add';

export default async function addToAllFiles(
  plugin: IconizePlugin,
  rule: CustomRule,
): Promise<void> {
  const fileItems = await getFileItems(plugin, rule);
  for (const fileItem of fileItems) {
    await add(plugin, rule, fileItem.file, getFileItemTitleEl(fileItem));
  }
}
