import config from '@/config';
import IconizePlugin from '@/main';
// import { logger } from '@/lib/logger-service';
import style from './style';
import svg from './svg';
import { getSvgFromLoadedIcon, nextIdentifier } from '@/engine';

const removeIconInNode = (el: HTMLElement): void => {
  const iconNode = el.querySelector('.iconize-icon');
  if (!iconNode) {
    return;
  }

  iconNode.remove();
};

interface RemoveOptions {
  container?: HTMLElement;
}

const removeIconInPath = (path: string, options?: RemoveOptions): void => {
  const node =
    options?.container ?? document.querySelector(`[data-path="${path}"]`);
  if (!node) {
    return;
  }

  removeIconInNode(node);
};

interface SetIconForNodeOptions {
  color?: string;
  shouldApplyAllStyles?: boolean;
}

const setIconForNode = (
  plugin: IconizePlugin,
  iconName: string,
  node: HTMLElement,
  options?: SetIconForNodeOptions,
): void => {
  options ??= {};
  options.shouldApplyAllStyles ??= true;

  // Gets the possible icon based on the icon name.
  const iconNextIdentifier = nextIdentifier(iconName);
  const possibleIcon = getSvgFromLoadedIcon(
    plugin,
    iconName.substring(0, iconNextIdentifier),
    iconName.substring(iconNextIdentifier),
  );

  if (possibleIcon) {
    const isMaterialIcon = iconName.startsWith('Mi');
    // If it's a Material icon, we skip complex styling if requested,
    // but by default Iconize might want to apply its own margin/size
    let iconContent =
      options?.shouldApplyAllStyles && !isMaterialIcon
        ? style.applyAll(plugin, possibleIcon, node)
        : possibleIcon;

    if (options?.color && !isMaterialIcon) {
      node.style.color = options.color;
      iconContent = svg.colorize(iconContent, options.color);
    }
    node.innerHTML = iconContent;
  } else if (iconName.includes('<svg')) {
    node.innerHTML = options?.shouldApplyAllStyles
      ? style.applyAll(plugin, iconName, node)
      : iconName;
  }

  node.setAttribute('title', iconName);
};

interface CreateOptions {
  container?: HTMLElement;
  color?: string;
}

const createIconNode = (
  plugin: IconizePlugin,
  path: string,
  iconName: string,
  options?: CreateOptions,
): void => {
  const node =
    options?.container ?? document.querySelector(`[data-path="${path}"]`);
  if (!node) {
    return;
  }

  // Find the title element where the icon should be prepended.
  const titleNode =
    node.querySelector('.nav-folder-title') ||
    node.querySelector('.nav-file-title') ||
    node;

  let iconNode: HTMLDivElement = node.querySelector('.iconize-icon');
  if (iconNode) {
    iconNode.setAttribute(config.attributes.icon, iconName);
    setIconForNode(plugin, iconName, iconNode, { color: options?.color });
  } else {
    iconNode = document.createElement('div');
    iconNode.setAttribute(config.attributes.icon, iconName);
    iconNode.classList.add('iconize-icon');

    setIconForNode(plugin, iconName, iconNode, { color: options?.color });

    if (titleNode.firstChild) {
      titleNode.insertBefore(iconNode, titleNode.firstChild);
    } else {
      titleNode.appendChild(iconNode);
    }
  }
};

const doesElementHasIconNode = (element: HTMLElement): boolean => {
  return element.querySelector('.iconize-icon') !== null;
};

const getIconFromElement = (element: HTMLElement): string | undefined => {
  const iconNode = element.querySelector('.iconize-icon');
  const existingIcon = iconNode?.getAttribute(config.attributes.icon);
  return existingIcon;
};

const getIconNodeFromPath = (path: string): HTMLElement | undefined => {
  return document
    .querySelector(`[data-path="${path}"]`)
    ?.querySelector('.iconize-icon');
};

export default {
  setIconForNode,
  createIconNode,
  doesElementHasIconNode,
  getIconFromElement,
  getIconNodeFromPath,
  removeIconInNode,
  removeIconInPath,
};
