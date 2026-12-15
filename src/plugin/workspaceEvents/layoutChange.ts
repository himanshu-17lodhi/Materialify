import IconHost from '@/main';

export function register(plugin: IconHost): void {
  plugin.registerEvent(
    plugin.app.workspace.on('layout-change', () => {
      plugin.handleChangeLayout();
    }),
  );
}
