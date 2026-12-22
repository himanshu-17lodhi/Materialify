import config from '@/config';
import { Notice } from 'obsidian';
import IconizePlugin from '@/main';
import { FileManager } from './file-manager';
import { IconPack } from './icon-pack';
import { logger } from '@/lib/loggerService';
import { generateIcon, getNormalizedName, nextIdentifier } from './util';
import { iconPackName } from '@/materialifyIcons/constants';
import { createIconPack } from '@/materialifyIcons/pack';

export interface Icon {
  name: string;
  prefix: string;
  displayName: string;
  iconPackName: string | null;
  filename: string;
  svgContent: string;
  svgViewbox: string;
  svgElement: string;
}

export class IconPackManager {
  private path: string;
  private iconPacks: IconPack[];
  private fileManager: FileManager;
  private preloadedIcons: Icon[];

  constructor(
    private plugin: IconizePlugin,
    path: string,
  ) {
    this.setPath(path);
    this.fileManager = new FileManager(plugin);
    this.iconPacks = [];
    this.preloadedIcons = [];
  }

  public async init(): Promise<void> {
    if (!this.getIconPackByName(iconPackName)) {
      this.iconPacks.push(createIconPack(this.plugin));
    }
  }

  public async loadAll(): Promise<void> {
    const loadedIconPacks = await this.plugin.app.vault.adapter.list(this.path);

    for (const folderPath of loadedIconPacks.folders) {
      const folderName = folderPath.split('/').pop();
      if (!folderName || folderName === iconPackName) {
        continue;
      }

      const iconPack = new IconPack(this.plugin, folderName);
      const files = await this.fileManager.getFilesInDirectory(
        `${this.path}/${folderName}`,
      );
      const loadedIcons: Icon[] = [];

      for (const file of files) {
        const match = file.match(new RegExp(`${this.path}/${folderName}/(.*)`));
        if (!match) {
          continue;
        }
        const iconName = getNormalizedName(match[1]);
        const iconContent = await this.plugin.app.vault.adapter.read(file);
        const icon = generateIcon(iconPack, iconName, iconContent);
        if (icon) {
          loadedIcons.push(icon);
        }
      }

      iconPack.setIcons(loadedIcons);
      if (!this.getIconPackByName(folderName)) {
        this.iconPacks.push(iconPack);
        logger.info(
          `Loaded icon pack '${folderName}' (amount of icons: ${loadedIcons.length})`,
        );
      }
    }
  }

  public async createDefaultDirectory(): Promise<void> {
    await this.fileManager.createDirectory(this.path, '');
  }

  public async loadUsedIcons(icons: string[]): Promise<void> {
    for (const entry of icons) {
      if (!entry) {
        continue;
      }
      await this.loadPreloadedIcon(entry);
    }
  }

  public async loadPreloadedIcon(iconName: string): Promise<void> {
    const nextLetter = nextIdentifier(iconName);
    const prefix = iconName.substring(0, nextLetter);
    const name = iconName.substring(nextLetter);

    const iconPack = this.getIconPackByPrefix(prefix);
    if (!iconPack) {
      if (!this.plugin.getSettings().iconsBackgroundCheckEnabled) {
        new Notice(
          `Seems like you do not have an icon pack installed. (${iconName})`,
          5000,
        );
      }
      return;
    }

    const fullPath = `${this.path}/${iconPack.getName()}/${name}.svg`;
    if (!(await this.plugin.app.vault.adapter.exists(fullPath))) {
      logger.error(
        `Icon with name '${name}' was not found (full path: ${fullPath})`,
      );
      return;
    }

    const content = await this.plugin.app.vault.adapter.read(fullPath);
    const icon = generateIcon(iconPack, name, content);
    if (icon) {
      this.preloadedIcons.push(icon);
    }
  }

  public async moveIconPackDirectories(
    from: string,
    to: string,
  ): Promise<void> {
    for (const iconPack of this.iconPacks) {
      const packName = iconPack.getName();
      if (
        !(await this.plugin.app.vault.adapter.exists(`${from}/${packName}`))
      ) {
        continue;
      }

      const doesDirExist = await this.fileManager.createDirectory(
        this.path,
        packName,
      );
      if (doesDirExist) {
        new Notice(`Directory with name ${packName} already exists.`);
        continue;
      }

      new Notice(`Moving ${packName}...`);
      const filesInDirectory = await this.fileManager.getFilesInDirectory(
        `${from}/${packName}`,
      );

      for (const file of filesInDirectory) {
        const fileName = file.split('/').pop();
        await this.plugin.app.vault.adapter.copy(
          `${from}/${packName}/${fileName}`,
          `${to}/${packName}/${fileName}`,
        );
      }

      new Notice(`...moved ${packName}`);
    }

    for (const iconPack of this.iconPacks) {
      const packName = iconPack.getName();
      if (await this.plugin.app.vault.adapter.exists(`${from}/${packName}`)) {
        await this.plugin.app.vault.adapter.rmdir(`${from}/${packName}`, true);
      }
    }

    if (!to.startsWith(from)) {
      await this.plugin.app.vault.adapter.rmdir(from, true);
    }
  }

  public doesIconExists(iconName: string): boolean {
    return (
      this.allLoadedIconNames.find(
        (icon) =>
          icon.name === iconName || icon.prefix + icon.name === iconName,
      ) !== undefined
    );
  }

  public get allLoadedIconNames(): Icon[] {
    return this.iconPacks.reduce((total: Icon[], iconPack) => {
      total.push(...iconPack.getIcons());
      return total;
    }, []);
  }

  public setPath(newPath: string): void {
    if (newPath === 'plugins/obsidian-icon-folder/icons') {
      newPath = '.obsidian/plugins/obsidian-icon-folder/icons';
      new Notice(
        `[${config.PluginName}] Due to a change in version v1.2.2, the icon pack folder changed. Please change it in the settings to not be directly in /plugins.`,
        8000,
      );
    }

    if (newPath.startsWith('/')) {
      newPath = newPath.slice(1);
    }

    this.path = newPath;
  }

  public getPath(): string {
    return this.path;
  }

  public getIconPackByName(name: string): IconPack | undefined {
    return this.iconPacks.find((iconPack) => iconPack.getName() === name);
  }

  public getIconPackByPrefix(prefix: string): IconPack | undefined {
    return this.iconPacks.find((iconPack) => iconPack.getPrefix() === prefix);
  }

  public getIconPacks(): IconPack[] {
    return this.iconPacks;
  }

  public getPreloadedIcons(): Icon[] {
    return this.preloadedIcons;
  }
}

export {
  getNormalizedName,
  nextIdentifier,
  generateIcon,
  getSvgFromLoadedIcon,
} from './util';
export { IconPack } from './icon-pack';
