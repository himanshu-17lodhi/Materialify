import IconHost from '@/main';

export default abstract class IconFolderSetting {
  protected plugin: IconHost;
  protected containerEl: HTMLElement;

  constructor(plugin: IconHost, containerEl: HTMLElement) {
    this.plugin = plugin;
    this.containerEl = containerEl;
  }

  public abstract display(): void;
}
