import { TAbstractFile, View, WorkspaceLeaf } from 'obsidian';
import IconHost from '@/main';

interface FileExplorerWorkspaceLeaf extends WorkspaceLeaf {
  containerEl: HTMLElement;
  view: FileExplorerView;
}

interface FileExplorerView extends View {
  fileItems: { [path: string]: TAbstractFile };
}

export default abstract class InternalPluginInjector {
  protected plugin: IconHost;

  constructor(plugin: IconHost) {
    this.plugin = plugin;
  }

  get fileExplorers(): FileExplorerWorkspaceLeaf[] {
    return this.plugin.app.workspace.getLeavesOfType(
      'file-explorer',
    ) as unknown as FileExplorerWorkspaceLeaf[];
  }

  onMount(): void {}

  abstract get enabled(): boolean;

  abstract register(): void;
}
