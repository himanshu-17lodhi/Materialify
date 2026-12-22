import { describe, expect, it } from 'vitest';
import { getAllOpenedFiles, readFileSync } from '@/util';

describe('readFileSync', () => {
  it('should read file content', async () => {
    const mockFileContent = 'Hello World!';
    const mockFile = new Blob([mockFileContent], { type: 'text/plain' });
    const result = await readFileSync(mockFile as any);
    expect(result).toBe(mockFileContent);
  });
});

describe('getAllOpenedFiles', () => {
  it('should return all opened files', () => {
    const plugin: any = {
      app: {
        workspace: {
          getLeavesOfType: () => [
            {
              view: {
                file: {
                  path: 'file/path',
                },
              },
            },
          ],
        },
      },
    };

    const openedFiles = getAllOpenedFiles(plugin);
    expect(openedFiles).toHaveLength(1);
    expect(openedFiles[0]).toEqual({
      path: 'file/path',
      pinned: false,
      leaf: {
        view: {
          file: {
            path: 'file/path',
          },
        },
      },
    });
  });
});
