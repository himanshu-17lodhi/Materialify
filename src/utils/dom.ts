import config from '@/config';
import IconHost from '@/main';
// import { logger } from '@/lib/logger-service';
import style from './style';
import svg from './svg';
import { getSvgFromLoadedIcon, nextIdentifier } from '@/engine';

const removeIconInNode = (el: HTMLElement): void => {
  const iconNode = el.querySelector('.ic-node');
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
  plugin: IconHost,
  iconName: string,
  node: HTMLElement,
  options?: SetIconForNodeOptions,
): void => {
  options ??= {};
  options.shouldApplyAllStyles ??= true;

  const iconNextIdentifier = nextIdentifier(iconName);
  const possibleIcon = getSvgFromLoadedIcon(
    plugin,
    iconName.substring(0, iconNextIdentifier),
    iconName.substring(iconNextIdentifier),
  );

  if (possibleIcon) {
    const isMaterialIcon = iconName.startsWith('Mi');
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
  plugin: IconHost,
  path: string,
  iconName: string,
  options?: CreateOptions,
): void => {
  const node =
    options?.container ?? document.querySelector(`[data-path="${path}"]`);
  if (!node) {
    return;
  }

  const titleNode =
    node.querySelector('.nav-folder-title') ||
    node.querySelector('.nav-file-title') ||
    node;

  let iconNode: HTMLDivElement = node.querySelector('.ic-node');
  if (iconNode) {
    iconNode.setAttribute(config.attributes.icon, iconName);
    setIconForNode(plugin, iconName, iconNode, { color: options?.color });
  } else {
    iconNode = document.createElement('div');
    iconNode.setAttribute(config.attributes.icon, iconName);
    iconNode.classList.add('ic-node');

    setIconForNode(plugin, iconName, iconNode, { color: options?.color });

    if (titleNode.firstChild) {
      titleNode.insertBefore(iconNode, titleNode.firstChild);
    } else {
      titleNode.appendChild(iconNode);
    }
  }
};

const doesElementHasIconNode = (element: HTMLElement): boolean => {
  return element.querySelector('.ic-node') !== null;
};

const getIconFromElement = (element: HTMLElement): string | undefined => {
  const iconNode = element.querySelector('.ic-node');
  const existingIcon = iconNode?.getAttribute(config.attributes.icon);
  return existingIcon;
};

const getIconNodeFromPath = (path: string): HTMLElement | undefined => {
  return document
    .querySelector(`[data-path="${path}"]`)
    ?.querySelector('.ic-node');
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
