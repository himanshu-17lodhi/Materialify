import IconHost from '@/main';
import dom from '@/utils/dom';

export default async function update(
  plugin: IconHost,
  iconName: string,
  iconContainer: HTMLElement,
) {
  dom.setIconForNode(plugin, iconName, iconContainer);
  // TODO: Refactor to include option to `insertIconToNode` function.
  iconContainer.style.margin = null;
}
