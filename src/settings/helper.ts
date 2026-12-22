import customRule from '@/lib/customRule';
import style from '@/utils/style';
import IconizePlugin from '@/main';
import { getFileItemTitleEl } from '@/util';
import svg from '@/utils/svg';

const refreshStyleOfIcons = async (plugin: IconizePlugin): Promise<void> => {
  style.refreshIconNodes(plugin);
  for (const rule of customRule.getSortedRules(plugin)) {
    const fileItems = await customRule.getFileItems(plugin, rule);
    for (const fileItem of fileItems) {
      const titleEl = getFileItemTitleEl(fileItem);
      const iconNode = titleEl.querySelector('.iconize-icon') as HTMLElement;
      let iconContent = iconNode.innerHTML;
      iconContent = style.applyAll(plugin, iconContent, iconNode);
      if (rule.color) {
        iconContent = svg.colorize(iconContent, rule.color);
        iconNode.style.color = rule.color;
      }
      iconNode.innerHTML = iconContent;
    }
  }
};

export default {
  refreshStyleOfIcons,
};
