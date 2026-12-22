import config from '@/config';
import { logger } from '@/lib/loggerService';
import IconizePlugin from '@/main';
import { Notice } from 'obsidian';
import { getNormalizedName } from './util';

export class FileManager {
  constructor(private plugin: IconizePlugin) {}

  public async createFile(
    iconPackName: string,
    path: string,
    filename: string,
    content: string,
    absoluteFilename?: string,
  ): Promise<void> {
    const normalizedFilename = getNormalizedName(filename);
    const exists = await this.plugin.app.vault.adapter.exists(
      `${path}/${iconPackName}/${normalizedFilename}`,
    );
    if (exists) {
      const folderSplit = absoluteFilename.split('/');
      if (folderSplit.length >= 2) {
        const folderName = folderSplit[folderSplit.length - 2];
        const newFilename = folderName + normalizedFilename;
        await this.plugin.app.vault.adapter.write(
          `${path}/${iconPackName}/${newFilename}`,
          content,
        );
        logger.info(
          `Renamed old file ${normalizedFilename} to ${newFilename} due to duplication`,
        );
        new Notice(
          `[${config.PluginName}] Renamed ${normalizedFilename} to ${newFilename} to avoid duplication.`,
          8000,
        );
      } else {
        logger.warn(
          `Could not create icons with duplicated file names (file name: ${normalizedFilename})`,
        );
        new Notice(
          `[${config.PluginName}] Could not create duplicated icon name (${normalizedFilename})`,
          8000,
        );
      }
    } else {
      await this.plugin.app.vault.adapter.write(
        `${path}/${iconPackName}/${normalizedFilename}`,
        content,
      );
    }
  }

  // TODO: Maybe remove `path` and combine with `dir` param.
  public async createDirectory(path: string, dir: string): Promise<boolean> {
    const doesDirExist = await this.plugin.app.vault.adapter.exists(
      `${path}/${dir}`,
    );
    if (!doesDirExist) {
      await this.plugin.app.vault.adapter.mkdir(`${path}/${dir}`);
    }

    return doesDirExist;
  }

  public async deleteFile(filePath: string): Promise<void> {
    await this.plugin.app.vault.adapter.remove(filePath);
  }

  public async getFilesInDirectory(dir: string): Promise<string[]> {
    if (!(await this.plugin.app.vault.adapter.exists(dir))) {
      return [];
    }

    return (await this.plugin.app.vault.adapter.list(dir)).files;
  }
}
