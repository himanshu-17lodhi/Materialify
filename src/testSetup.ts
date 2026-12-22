import { writeFileSync } from 'fs';
import { join } from 'path';
import { beforeEach, vi } from 'vitest';

beforeEach(() => {
  vi.clearAllMocks();
});

(async () => {
  const obsidianModuleDir = join(__dirname, '../node_modules/obsidian');
  const mainFilePath = join(obsidianModuleDir, 'main.js');

  writeFileSync(mainFilePath, '');

  const packageJsonPath = join(obsidianModuleDir, 'package.json');
  const packageJson = (await import(packageJsonPath)).default;
  delete packageJson.main;
  packageJson.main = 'main.js';

  writeFileSync(packageJsonPath, JSON.stringify(packageJson, null, 2));
})();
