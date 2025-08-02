
import { ai } from '../index';
import { z } from 'zod';
import { promises as fs } from 'fs';

const directoryHandlerSchema = z.object({
  operation: z.enum(['create', 'delete', 'list']),
  path: z.string(),
});

export const directoryHandler = ai.defineTool(
  {
    name: 'directoryHandler',
    description: 'Mengelola direktori (membuat, menghapus, membaca isi).',
    inputSchema: directoryHandlerSchema,
    outputSchema: z.union([z.string(), z.array(z.string())]),
  },
  async ({ operation, path: dirPath }) => {
    try {
      switch (operation) {
        case 'create':
          await fs.mkdir(dirPath, { recursive: true });
          return `Direktori berhasil dibuat: ${dirPath}`;
        case 'delete':
          await fs.rm(dirPath, { recursive: true, force: true });
          return `Direktori berhasil dihapus: ${dirPath}`;
        case 'list':
          const files = await fs.readdir(dirPath);
          return files;
        default:
          throw new Error(`Operasi tidak valid: ${operation}`);
      }
    } catch (error: any) {
      throw new Error(`Kesalahan pada operasi direktori: ${error.message}`);
    }
  }
);
