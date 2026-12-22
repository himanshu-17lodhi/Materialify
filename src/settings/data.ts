export enum IconInTitlePosition {
  Above = 'above',
  Inline = 'inline',
}

export interface ExtraMarginSettings {
  top?: number;
  right?: number;
  bottom?: number;
  left?: number;
}

export interface CustomRule {
  rule: string;
  icon: string;
  order: number;
  color?: string;
  useFilePath?: boolean;
  for?: 'everything' | 'files' | 'folders';
}

export interface IconFolderSettings {
  iconPacksPath: string;
  fontSize: number;
  iconColor: string | null;
  extraMargin: ExtraMarginSettings;
  recentlyUsedIcons: string[];
  recentlyUsedIconsSize: number;
  rules: CustomRule[];
  iconInTabsEnabled: boolean;
  iconInTitleEnabled: boolean;
  iconInTitlePosition: IconInTitlePosition;
  iconsBackgroundCheckEnabled: boolean;
  iconInFrontmatterEnabled: boolean;
  iconInFrontmatterFieldName: string;
  iconColorInFrontmatterFieldName: string;
  iconsInNotesEnabled: boolean;
  iconsInLinksEnabled: boolean;
  iconIdentifier: string;
  debugMode?: boolean;
  useInternalPlugins?: boolean;
  automaticMaterialIconTheme?: boolean;
}

export const defaults: IconFolderSettings = {
  iconPacksPath: '.obsidian/icons',
  fontSize: 16,
  iconColor: null,
  recentlyUsedIcons: [],
  recentlyUsedIconsSize: 5,
  rules: [],
  extraMargin: {
    top: 0,
    right: 4,
    bottom: 0,
    left: 0,
  },
  iconInTabsEnabled: false,
  iconInTitleEnabled: false,
  iconInTitlePosition: IconInTitlePosition.Above,
  iconInFrontmatterEnabled: false,
  iconInFrontmatterFieldName: 'icon',
  iconColorInFrontmatterFieldName: 'iconColor',
  iconsBackgroundCheckEnabled: false,
  iconsInNotesEnabled: true,
  iconsInLinksEnabled: true,
  iconIdentifier: ':',
  debugMode: false,
  useInternalPlugins: false,
  automaticMaterialIconTheme: true,
};
